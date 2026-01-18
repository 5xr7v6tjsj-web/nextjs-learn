"use client";
// import { serverUtils } from "@/utils/server-utils";
import { clientUtils } from "@/utils/client-utils";

export default function ClientRoutePage() {
  // const utilsMessage = serverUtils();
  const clientMessage = clientUtils();
  return (
    <div>
      <h1>Client Route Page</h1>
      <p>This page is rendered on the client side.</p>
    </div>
  );
}
