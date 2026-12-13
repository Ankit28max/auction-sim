import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-slate-950 text-white">
      <section className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] px-6 text-center">

        <p className="text-yellow-400 mb-4">
          The Ultimate Cricket Auction Experience
        </p>

        <h1 className="text-5xl md:text-7xl font-bold">
          Build Your Dream
          <span className="block text-yellow-400">
            IPL Squad.
          </span>
        </h1>

        <p className="text-gray-400 max-w-xl mt-6">
          Compete with friends, bid for your favourite
          players and build the ultimate cricket franchise.
        </p>

        <div className="flex gap-4 mt-8">
          <Link
            href="/auction/create"
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold"
          >
            Create Auction
          </Link>

          <Link
            href="/auction/join"
            className="border border-gray-600 px-6 py-3 rounded-lg"
          >
            Join Auction
          </Link>
        </div>

        <Link
          href="/players"
          className="mt-6 text-gray-400 hover:text-white"
        >
          Explore Players →
        </Link>

      </section>
    </main>
  );
}