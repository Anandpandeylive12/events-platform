import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Event";

export async function PATCH(req, { params }) {
  await connectDB();
  const { status } = await req.json();

  await Event.findByIdAndUpdate(params.id, {
    status
  });

  return Response.json({ success: true });
}
