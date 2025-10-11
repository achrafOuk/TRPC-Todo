import type { FastifyReply, FastifyRequest } from "fastify";

// this function run before any request
function parseCookieString(cookies: string) {
	if (typeof cookies === "undefined") return undefined;
	const cookies_record: Map<string, string> = new Map();
	const tokens = cookies.split("; ");
	for (const index in tokens) {
		const token = tokens[index].split("=");
		cookies_record.set(token[0], token[1]);
	}
	return cookies_record;
}

import type { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify";

import type { CreateWSSContextFnOptions } from "@trpc/server/adapters/ws";

// Helper to check if context is HTTP request

// Create context function that handles both HTTP and WebSocket
export async function createContext({
	res,
	req,
	info,
}: CreateFastifyContextOptions) {
	let token: string | undefined;
	// get the token via the websocket
	if (req.headers.cookie) {
		token = parseCookieString(req.headers.cookie)?.get("token");
	} else token = req.cookies?.token;
	const user: null | { id: number } = token ? { id: 1 } : null;

	return { user, res: res, req: req };
}
export type Context = Awaited<ReturnType<typeof createContext>>;
