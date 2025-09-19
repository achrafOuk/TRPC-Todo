import Link from "next/link";

export default function Navbar()
{
    return (
        <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
            
            <div className="flex items-center space-x-6">
                <Link href="#" className="text-xl font-bold text-black">MyApp</Link>
                <Link href="/" className="text-black ">Home</Link>
            </div>

            <div className="flex items-center space-x-4">
                <Link href="/login"
                className="px-4 py-2 text-black rounded-lg transition">
                Login
                </Link>
            </div>

            </div>
        </div>
        </nav>

    )

}