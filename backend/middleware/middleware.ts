//
import type { FastifyReply, FastifyRequest } from "fastify";

// this function run before any request
export async function createContext({ res, req, }: { res: FastifyReply; req: FastifyRequest; }) 
{
	const token:string | undefined = req.headers?.authorization || req.cookies?.token;
	console.log("req cookies:", token);
	const user: null | { id: number } = token ? { id: 1 } : null;
	return { res, req, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;

