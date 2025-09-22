import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import { cookies } from "next/headers.js";
import type { AppRouter } from "../../../backend/main.ts";

export async function getServerTrpcClient() {
  // const cookieStore = await cookies();
  // const cookieHeader = cookieStore.toString(); // serialize cookies

  return createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url: "http://localhost:3000/trpc",
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            headers: {
              ...init?.headers,
              // cookie: cookieHeader, // 🔑 forward cookies
            },
          }),
      }),
    ],
  });
}

export const client = await getServerTrpcClient();
