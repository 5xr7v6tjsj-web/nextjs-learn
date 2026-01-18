import { clerkClient } from "@clerk/nextjs/server";
import { setRole, removeRole } from "./actions";

export default async function AdminPage() {
  const client = await clerkClient();

  const users = (await client.users.getUserList()).data;

  return (
    <>
      <h1>Admin Page</h1>
      {users.map((user) => {
        return (
          <div
            key={user.id}
            className={`flex items-center justify-between gap-4 p-4 ${
              users.indexOf(user) % 2 === 0
                ? "bg-neutral-50 dark:bg-neutral-800"
                : "bg-white dark:bg-neutral-900"
            }`}
          >
            <div className="flex gap-8">
              <div className="dark:text-neutral-200">
                {user.firstName} {user.lastName}
              </div>
              <div className="dark:text-neutral-200">
                {
                  user.emailAddresses.find(
                    (email) => email.id === user.primaryEmailAddressId
                  )?.emailAddress
                }
              </div>
              <div className="dark:text-neutral-200">
                {user.publicMetadata.role as string}
              </div>
            </div>

            <div className="flex gap-2">
              <form action={setRole} className="inline">
                <input type="hidden" name="id" value={user.id} />
                <input type="hidden" name="role" value="admin" />
                <button
                  type="submit"
                  className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-700 rounded-md"
                >
                  Make Admin
                </button>
              </form>

              <form action={setRole} className="inline">
                <input type="hidden" name="id" value={user.id} />
                <input type="hidden" name="role" value="user" />
                <button
                  type="submit"
                  className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-700 rounded-md"
                >
                  Make User
                </button>
              </form>

              <form action={removeRole} className="inline">
                <input type="hidden" name="id" value={user.id} />
                <button
                  type="submit"
                  className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-700 rounded-md"
                >
                  Remove Role
                </button>
              </form>
            </div>
          </div>
        );
      })}
    </>
  );
}
