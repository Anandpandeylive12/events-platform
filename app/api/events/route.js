import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";

export async function GET() {
  await connectDB();
  const events = await Event.find({ status: "approved" }).sort({ lastScrapedAt: -1 });
  return Response.json(events);
}
