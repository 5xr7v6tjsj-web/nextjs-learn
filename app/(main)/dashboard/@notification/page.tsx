import { Card } from "@/components/card";
import Link from "next/link";

export default function NotificationPage() {
  return (
    <Card>
      Notification Page
      <Link href="/dashboard/archived">Go to Archived Notification Page</Link>
    </Card>
  );
}
