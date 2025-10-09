import {
  createTRPCProxyClient,
  createWSClient,
  httpBatchLink,
  splitLink,
  wsLink,
} from "@trpc/client";
import { cookies } from "next/headers.js";
import type { AppRouter } from "../../../backend/main.ts";

export async function getServerTRPCClient() {
  return createTRPCProxyClient<AppRouter>({
    links: [
      splitLink({
        condition(op) {
          return op.type === "subscription";
        },
        true: wsLink({
          client: createWSClient({
            url: "ws://localhost:3001/trpc",
            // WebSocket options to send cookies
            WebSocket: class extends WebSocket {},
            // Connection params for authentication
            connectionParams: async () => {
              // For client-side, cookies are sent automatically
              if (typeof window !== "undefined") {
                return {};
              }
              // For server-side, you need to manually pass cookies
              return {
                cookie: (await cookies())?.toString(),
              };
            },
          }),
        }),
        false: httpBatchLink({
          url: "http://localhost:3001/trpc",
          async fetch(url, options) {
            if (typeof window === "undefined") {
              return fetch(url, {
                ...options,
                credentials: "include",
                headers: {
                  ...options?.headers,
                  cookie: (await cookies())?.toString(),
                },
              });
            } else {
              return fetch(url, {
                ...options,
                credentials: "include",
              });
            }
          },
        }),
      }),
    ],
  });
}

export const client = await getServerTRPCClient();
