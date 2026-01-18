import { type NextRequest } from "next/server";
import { headers, cookies } from "next/headers";

export const dynamic = "force-static"; // 缓存策略，强制静态
export const revalidate = 20; // ISR，设置为20秒

export async function GET(request: NextRequest) {
  const headersList = await headers();
  const cookiesList = await cookies();

  // console.log("Request Headers:", headersList);
  // console.log("Request Cookies:", cookiesList);
  return new Response("<h1>Profile API Response</h1>", {
    headers: { "Content-Type": "text/html", "Set-Cookie": "session=12345" },
    status: 200,
  });
}
