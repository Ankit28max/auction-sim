import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

async function DashboardContent() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-4xl font-bold">
                    Welcome, {session.user.name}!
                </h1>

                <p className="text-gray-400 mt-2">
                    Ready to build your dream IPL squad?
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">

                    {["Auctions Played", "Auctions Won", "Active Rooms"].map(
                        (title) => (
                            <div
                                key={title}
                                className="bg-slate-900 border border-gray-800 rounded-xl p-6"
                            >
                                <h2 className="text-3xl font-bold text-yellow-400">
                                    0
                                </h2>
                                <p className="text-gray-400 mt-2">{title}</p>
                            </div>
                        )
                    )}

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

                    <div className="bg-slate-900 border border-gray-800 rounded-xl p-6">
                        <h2 className="text-2xl font-bold">
                            Create Auction
                        </h2>

                        <p className="text-gray-400 mt-2 mb-6">
                            Host a private auction and invite your friends.
                        </p>

                        <Link
                            href="/auction/create"
                            className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold"
                        >
                            Create Room
                        </Link>
                    </div>

                    <div className="bg-slate-900 border border-gray-800 rounded-xl p-6">
                        <h2 className="text-2xl font-bold">
                            Join Auction
                        </h2>

                        <p className="text-gray-400 mt-2 mb-6">
                            Join an existing auction using a room code.
                        </p>

                        <Link
                            href="/auction/join"
                            className="inline-block border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg"
                        >
                            Join Room
                        </Link>
                    </div>

                </div>

                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Recent Auctions
                </h2>

                <div className="border border-gray-800 rounded-xl p-10 text-center text-gray-400">
                    You haven't participated in any auctions yet.
                </div>

            </div>
        </main>
    );
}

export default function Dashboard() {
    return (
        <Suspense fallback={<p>Loading dashboard...</p>}>
            <DashboardContent />
        </Suspense>
    );
}