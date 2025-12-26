import mongoose from "mongoose";

const { Schema, model } = mongoose;

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
    },
    profilepic: {
      type: String,
    },
    coverpic: {
      type: String,
    },
    razorpayid: {
      type: String,
    },
    razorpaysecret: {
      type: String,
    },
  },
  { timestamps: true }
);

// Ensure indexes are created
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ username: 1 }, { unique: true });

export default mongoose.models.User || model("User", UserSchema);