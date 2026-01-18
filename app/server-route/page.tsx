import { serverUtils } from "@/utils/server-utils";
// import { clientUtils } from "@/utils/client-utils";

export default function ServerRoutePage() {
  const utilsMessage = serverUtils();
  // const clientMessage = clientUtils(); // This will cause an error if uncommented
  return (
    <div>
      <h1>Server Route Page</h1>
      <p>{utilsMessage}</p>
    </div>
  );
}
