import { handleVolunteerPost } from "@/lib/intake";

export async function POST(request: Request) {
  return handleVolunteerPost(request);
}
