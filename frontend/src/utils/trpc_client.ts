import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import {  cookies } from "next/headers.js";
import type { AppRouter } from "../../../backend/main.ts";

export async function getServerTRPCClient(token?: string) {
  return createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url: "http://localhost:3001/trpc",
        async fetch(url, options) {
          if (typeof window === "undefined")
          {

            return fetch(url, {
              ...options,
              credentials: 'include',
              headers: {
                ...options?.headers,
                authorization: token ? `Bearer ${token}` : "",
                cookie: await cookies().toString(), // Forward all cookies
              },
            });
          }
          else
          {
            return fetch(url, {
              ...options,
              credentials: 'include',
            });
          }
        },
      }),
    ],
  });
}

export const client = await getServerTRPCClient();
