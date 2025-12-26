import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      authorization: {
        params: {
          scope: "read:user user:email",
        },
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider !== "github") return true;

      try {
        await connectDb();

        // Handle missing email from GitHub
        const email = user.email || 
                     profile?.email || 
                     `${profile.login}@users.noreply.github.com`;

        console.log("SignIn attempt:", { email, username: profile.login });

        let existingUser = await User.findOne({ email });

        if (!existingUser) {
          existingUser = await User.create({
            email,
            username: profile.login,
            name: profile.name || profile.login,
            profilepic: user.image,
          });
          console.log("New user created:", existingUser.username);
        } else {
          console.log("Existing user found:", existingUser.username);
        }

        // Ensure NextAuth user object is consistent
        user.email = email;
        user.name = existingUser.username;

        return true;
      } catch (error) {
        console.error("❌ NextAuth signIn error:", error);
        return false;
      }
    },

    async session({ session, token }) {
      try {
        if (!session?.user?.email) {
          console.log("No email in session");
          return session;
        }

        await connectDb();

        const dbUser = await User.findOne({ email: session.user.email });

        if (dbUser) {
          session.user.id = dbUser._id.toString();
          session.user.name = dbUser.username;
          console.log("Session updated for:", dbUser.username);
        } else {
          console.log("No user found for email:", session.user.email);
        }

        return session;
      } catch (error) {
        console.error("❌ NextAuth session error:", error);
        return session;
      }
    },

    async jwt({ token, user, account, profile }) {
      if (user) {
        token.email = user.email;
        token.name = user.name;
      }
      return token;
    },
  },

  pages: {
    signIn: '/login',
    error: '/login',
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
  
  debug: true, // Enable debug mode to see detailed logs
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };