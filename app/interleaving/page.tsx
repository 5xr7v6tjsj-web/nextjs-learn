import ClientComponent from "@/components/client-component";
import ServerComponent from "@/components/server-component";

export default function InterleavingPage() {
  return (
    <div>
      <h1>Interleaving Client and Server Components</h1>
      <ClientComponent>
        <ServerComponent />
      </ClientComponent>
    </div>
  );
}
