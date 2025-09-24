import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import { cookies } from "next/headers.js";
import type { AppRouter } from "../../../backend/main.ts";

export async function getServerTrpcClient() {
  return createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url: "https://localhost:8000/trpc",
        async headers() {
          const getCookies = await cookies();
          const token = getCookies.get("token")?.value || "";
          console.log("token in trpc client:",token)
          return {
            cookie: token,
            // authorization: `Bearer ${token}`,
          };
        },
      }),
    ],
  });
}

export const client = await getServerTrpcClient();

