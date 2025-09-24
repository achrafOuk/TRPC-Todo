//
import type { FastifyReply, FastifyRequest } from "fastify";

// this function run before any request
export async function createContext({ res, req, }: { res: FastifyReply; req: FastifyRequest; }) 
{
	console.log("req cookies:", req.cookies);
	const user: null | { id: number } = req.cookies?.token ? { id: 1 } : null;
	return { res, req, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;

// Middleware to protect routes
