import { redirect } from "next/navigation";

export async function GET() {
  redirect("/profile-api/api");
}
