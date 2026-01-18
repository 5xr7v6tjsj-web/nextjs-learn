import { Card } from "@/components/card";
import Link from "next/link";

export default function ArchivedNotificationPage() {
  return (
    <Card>
      Archived Notification Page
      <Link href="/dashboard">Go to default Notification Page</Link>
    </Card>
  );
}
