import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../../../backend/main.ts";

export const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "http://localhost:3001/trpc",
       headers() {
        if (typeof window !== "undefined")
          return { Authorization: localStorage.getItem("token") ?? "" };
        return {}
      },
    }),
  ],
});

