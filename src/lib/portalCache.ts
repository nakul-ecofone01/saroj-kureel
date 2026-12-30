import { revalidatePath, revalidateTag } from "next/cache";
import { redisDel } from "./redis";

export const PORTAL_CACHE_TAG = "portal-data";
export const PORTAL_REDIS_KEY = "portal:public:v1";

export function invalidatePortalCache(): void {
  revalidateTag(PORTAL_CACHE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  void redisDel(PORTAL_REDIS_KEY);
}
