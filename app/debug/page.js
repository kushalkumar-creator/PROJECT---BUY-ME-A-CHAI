import connectDb from "@/db/connectDb";
import User from "@/models/User";

export default async function DebugPage() {
  await connectDb();
  
  const users = await User.find({}).lean();
  
  return (
    <div className="text-white p-10">
      <h1 className="text-3xl mb-4">All Users in Database</h1>
      <div className="bg-slate-800 p-4 rounded">
        <pre className="overflow-auto">
          {JSON.stringify(users, null, 2)}
        </pre>
      </div>
    </div>
  );
}