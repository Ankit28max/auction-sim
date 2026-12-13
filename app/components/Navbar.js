import Link from "next/link";

export default function Navbar() {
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

                    <Link
                        href="/login"
                        className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold"
                    >
                        Sign In
                    </Link>
                </div>

            </div>
        </nav>
    )
}