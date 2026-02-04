import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";

export async function POST(req) {
  await connectDB();
  const { id, status } = await req.json();

  await Event.findByIdAndUpdate(id, { status });

  return Response.json({ success: true });
}
