//
import type { FastifyReply, FastifyRequest } from "fastify";

// this function run before any request
export async function createContext({
	res,
	req,
}: {
	res: FastifyReply;
	req: FastifyRequest;
}) {
	console.log("req cookies:", req.cookies);
	const user: null | { id: number } = req.cookies?.token ? { id: 1 } : null;
	console.log("user context:", user);
	return { res, req, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;

// Middleware to protect routes

// export const isAuthed = trpc_server.middleware(({ ctx, next }: {ctx:any, next:any}) => {
//   if (!ctx.user) {
//     throw new TRPCError({ code: "UNAUTHORIZED" });
//   }
//   return next({ ctx: { user: ctx.user } });
// });
