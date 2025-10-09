import { initTRPC, TRPCError } from "@trpc/server";
import type { Context } from "../middleware/middleware";

// context to share auth

export const trpc_server = initTRPC.context<Context>().create();

export const publicProcedure = trpc_server.procedure;
const isAuthed = trpc_server.middleware(({ ctx, next }) => {
	console.log("context:", ctx?.user);
	if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
	return next({ ctx: { user: ctx.user } });
});

export const route = trpc_server.router;
export const protectRoute = trpc_server.procedure.use(isAuthed);
