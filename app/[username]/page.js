import React from "react";
import PaymentPage from "@/components/PaymentPage";
import { notFound } from "next/navigation";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export default async function Username({ params }) {
  await connectDb();

  const { username } = await params;

  let user = await User.findOne({ username: username }).lean();
  
  if (!user) {
    return notFound();
  }

  // Convert MongoDB _id to string
  const userData = {
    ...user,
    _id: user._id.toString()
  };

  return <PaymentPage username={username} />;
}

export async function generateMetadata({ params }) {
  const { username } = await params;
  return {
    title: `Support ${username} - Get Me a Chai`,
  };
}