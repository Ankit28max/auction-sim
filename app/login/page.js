import { signIn } from "@/auth";
import Link from "next/link";

export default function Login() {
    return (
        <main className="min-h-[calc(100vh-72px)] bg-slate-950 text-white flex items-center justify-center px-6">

            <div className="bg-slate-900 border border-gray-800 rounded-xl p-8 w-full max-w-md text-center">

                <h1 className="text-3xl font-bold">
                    Welcome Back
                </h1>

                <p className="text-gray-400 mt-3 mb-8">
                    Sign in to build your dream IPL squad.
                </p>

                <form
                    action={async () => {
                        "use server";
                        await signIn("google", {
                            redirectTo: "/dashboard",
                        });
                    }}
                >
                    <button
                        type="submit"
                        className="bg-white text-black w-full py-3 rounded-lg font-semibold hover:bg-gray-200 cursor-pointer"
                    >
                        Continue with Google
                    </button>
                </form>

                <Link
                    href="/"
                    className="inline-block mt-6 text-gray-400 hover:text-white"
                >
                    ← Back to Home
                </Link>

            </div>
        </main>
    );
}