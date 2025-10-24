import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// GET: fetch all tasks
export async function GET() {
  const client = await clientPromise;
  const tasks = await client.db("pracsphere").collection("tasks").find({}).toArray();
  return NextResponse.json(tasks);
}

// POST: add new task
export async function POST(req) {
  const { title, description, dueDate, status } = await req.json();
  const client = await clientPromise;
  const task = { title, description, dueDate, status: status || "pending" };
  await client.db("pracsphere").collection("tasks").insertOne(task);
  return NextResponse.json({ message: "Task added successfully!" });
}
