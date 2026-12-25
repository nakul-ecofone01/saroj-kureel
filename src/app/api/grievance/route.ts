import { handleGrievancePost } from "@/lib/intake";

export async function POST(request: Request) {
  return handleGrievancePost(request);
}
