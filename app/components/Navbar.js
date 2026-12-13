import Link from "next/link";
import { auth, signOut } from "../../auth";

export default async function Navbar() {
    const session = await auth();

    return (
        <nav className="bg-slate-950 text-white border-b border-gray-800">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                <Link href="/" className="text-2xl font-bold">
                    Auction<span className="text-yellow-400">Sim</span>
                </Link>

                <div className="flex items-center gap-6">

                    <Link href="/" className="hover:text-yellow-400">
                        Home
                    </Link>

                    <Link href="/players" className="hover:text-yellow-400">
                        Players
                    </Link>

                    <Link href="/teams" className="hover:text-yellow-400">
                        Teams
                    </Link>

                    {session?.user ? (
                        <>
                            <Link
                                href="/dashboard"
                                className="hover:text-yellow-400"
                            >
                                Dashboard
                            </Link>

                            <span className="text-gray-300">
                                {session.user.name}
                            </span>

                            <form
                                action={async () => {
                                    "use server";
                                    await signOut({ redirectTo: "/" });
                                }}
                            >
                                <button
                                    type="submit"
                                    className="bg-red-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-red-700"
                                >
                                    Logout
                                </button>
                            </form>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold"
                        >
                            Sign In
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
}