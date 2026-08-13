import { UserButton } from "@clerk/nextjs";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between border-b pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <UserButton />
        </div>
        <p className="text-gray-600">
          Welcome to your protected dashboard! If you are seeing this, your Clerk authentication and middleware route protection are working perfectly.
        </p>
      </div>
    </main>
  );
}