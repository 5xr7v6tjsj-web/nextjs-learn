type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
};

export default async function UsersServerPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  const users: User[] = await response.json();

  return (
    <div>
      <h1>User List (Server-Side)</h1>
      <ul className="space-y-4 p-4">
        {users.map((user) => (
          <li key={user.id} className="border p-4 rounded-md shadow-sm">
            <div className="font-bold">{user.name}</div>
            <div>{user.username}</div>
            <div>{user.email}</div>
            <div>{user.phone}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
