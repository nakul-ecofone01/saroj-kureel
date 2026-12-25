import { handleAppointmentPost } from "@/lib/intake";

export async function POST(request: Request) {
  return handleAppointmentPost(request);
}
