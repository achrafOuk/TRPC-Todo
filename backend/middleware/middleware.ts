import {  TRPCError } from "@trpc/server";
import {trpc_server} from '../utils/trpc'

export async function createContext({req}:{req:any})
{
	let user:  null | { id: number } = req.headers["x-authenticated"] === "true" ? {id:1} : null;
	return {req, user};
}

// Middleware to protect routes

// export const isAuthed = trpc_server.middleware(({ ctx, next }: {ctx:any, next:any}) => {
//   if (!ctx.user) {
//     throw new TRPCError({ code: "UNAUTHORIZED" });
//   }
//   return next({ ctx: { user: ctx.user } });
// });
