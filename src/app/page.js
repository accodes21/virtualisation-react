import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="flex flex-col items-center justify-between ">
        <Link href="/non-virtualised-list">Non Virtual List</Link>
        <Link href="/virtualised-list">Virtual List</Link>
        <Link href="/optimized-virtual-list">Optimized Virtual List</Link>
      </div>
    </main>
  );
}
