import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";
import Lead from "@/models/Lead";

export async function GET() {
  await connectDB();

  const total = await Event.countDocuments();
  const approved = await Event.countDocuments({ status: "approved" });
  const newEvents = await Event.countDocuments({ status: "new" });
  const inactive = await Event.countDocuments({ status: "inactive" });
  const leads = await Lead.countDocuments();

  return Response.json({
    total,
    approved,
    new: newEvents,
    inactive,
    leads
  });
}
