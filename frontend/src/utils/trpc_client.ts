import {
  createTRPCProxyClient,
  createWSClient,
  httpBatchLink,
  splitLink,
  wsLink,
} from "@trpc/client";
import { cookies } from "next/headers.js";
import type { AppRouter } from "../../../backend/main.ts";

export async function getServerTRPForServer() {
  return createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url: "http://localhost:3001/trpc",
        async fetch(url, options) {
          return fetch(url, {
            ...options,
            credentials: "include",
            headers: {
              ...options?.headers,
              cookie: await cookies().toString(), // Forward all cookies
            },
          });
        },
      }),
    ],
  });
}

export async function getTRPCForClient() {
  const wsClient = createWSClient({
    url: "ws://localhost:3001/trpc",
  });

  return createTRPCProxyClient<AppRouter>({
    links: [
      splitLink({
        condition(op) {
          console.log("op:", op.type);
          return op.type === "subscription";
        },
        true: wsLink({
          client: wsClient,
        }),
        false: httpBatchLink({
          url: "http://localhost:3001/trpc",
          fetch(url, options) {
            return fetch(url, {
              ...options,
              credentials: "include", // Ensures cookies are sent
            });
          },
        }),
      }),
    ],
  });
}

export const client = await getServerTRPForServer();
export const clientTRPC = await getTRPCForClient();
