import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

// DELETE: remove a task
export async function DELETE(req, { params }) {
  const client = await clientPromise;
  await client.db("pracsphere").collection("tasks").deleteOne({ _id: new ObjectId(params.id) });
  return NextResponse.json({ message: "Task deleted!" });
}

// PUT: update task status
export async function PUT(req, { params }) {
  const { status } = await req.json();
  const client = await clientPromise;
  await client.db("pracsphere").collection("tasks").updateOne(
    { _id: new ObjectId(params.id) },
    { $set: { status } }
  );
  return NextResponse.json({ message: "Task updated!" });
}
