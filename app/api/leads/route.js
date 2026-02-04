import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  await Lead.create({
    email: body.email,
    eventId: body.eventId
  });

  return Response.json({ success: true });
}
