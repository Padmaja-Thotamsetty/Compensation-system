import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-6">
        Compensation Intelligence System
      </h1>

      <p className="text-gray-300 mb-10 text-lg">
        Levels-based salary intelligence platform inspired by Levels.fyi
      </p>

      <div className="flex gap-5">
        <Link
          href="/salaries"
          className="bg-blue-500 px-5 py-3 rounded-lg"
        >
          Salary Table
        </Link>

        <Link
          href="/compare"
          className="bg-blue-500 px-5 py-3 rounded-lg"
        >
          Compare Salaries
        </Link>
      </div>
    </main>
  );
}