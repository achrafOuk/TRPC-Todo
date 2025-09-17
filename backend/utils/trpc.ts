import { initTRPC} from "@trpc/server";

export const trpc_server = initTRPC.create({});
export const publicProcedure = trpc_server.procedure;
export const route = trpc_server.router;