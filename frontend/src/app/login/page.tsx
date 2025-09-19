"use client"

import { useState, useTransition } from "react"
import LoginAction from "./action"
import Link from "next/link";
import { useRouter } from "next/navigation";

function Error({error}:{error:string})
{
    return(
        <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
            {error}
        </div>
    )
}

export default function LoginPage()
{
    const [error, setError] = useState<string|null>(null)

    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const handleUserLogin = (formData: FormData) => {
        startTransition(async () => {
            const login:string| Error = await LoginAction(formData);
            if ((typeof login === "string"))
            {
                localStorage.setItem("token",login);
                router.push("/login");
                return ;
            }
            else
                setError(login.message)
        });
    };

    return(
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="max-w-md w-full p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Login to Your Account</h2>
        <form action={handleUserLogin} className="space-y-5">
          {error  ?? <p>Error</p>}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 text-white block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="mt-1 text-white block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            disabled={isPending}
          >
            {!isPending ? "Login" : "loading......"}
          </button>
        </form>
        <p className="mt-6 text-sm text-center text-indigo-400 ">
          Don’t have an account?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            {" "}
            Register{" "}
          </Link>
        </p>
        <p className="mt-6 text-sm text-center text-gray-600">
          <Link href="#" className="text-blue-600 hover:underline">
            {" "}
            Forget your password?{" "}
          </Link>
        </p>
      </div>
    </div>
    )
}