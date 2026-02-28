import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="rounded-xl border bg-white p-8 shadow dark:bg-gray-900">
      <h1 className="mb-4 text-3xl font-bold">Interview Simulation Platform</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-300">
        Practice technical and behavioral interview questions, receive instant scoring, and track your performance.
      </p>
      <div className="flex gap-3">
        <Link href="/register" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Get Started</Link>
        <Link href="/login" className="rounded-lg border px-4 py-2">Login</Link>
      </div>
    </div>
  );
}
