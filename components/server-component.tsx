import fs from "fs";

export default function ServerComponent() {
  const data = fs.readdirSync("./");
  console.log("Server Component - Directory Listing:", data);
  return (
    <div>
      <h2>This is a Server Component</h2>
    </div>
  );
}
