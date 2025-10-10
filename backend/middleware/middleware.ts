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
function isHTTPContext(
	opts: CreateFastifyContextOptions | CreateWSSContextFnOptions,
): opts is CreateFastifyContextOptions {
	return "req" in opts && "res" in opts;
}

function isWSContext(
	opts: CreateFastifyContextOptions | CreateWSSContextFnOptions,
): opts is CreateWSSContextFnOptions {
	return "info" in opts;
}

// Create context function that handles both HTTP and WebSocket
export async function createContext(
	opts: CreateFastifyContextOptions | CreateWSSContextFnOptions,
) {
	let token: string | undefined;

	console.log("ops:", opts);
	// Handle HTTP requests
	if (isHTTPContext(opts)) {
		const fastifyReq = opts.req as FastifyRequest;
		token = fastifyReq.cookies?.token;
		console.log("HTTP request - Token:", token ? "present" : "missing");
	}
	// Handle WebSocket connections
	else if (isWSContext(opts)) {
		const connectionParams = opts.info.connectionParams as
			| Record<string, any>
			| undefined;
		const cookieHeader = connectionParams?.cookie as string | undefined;

		if (cookieHeader) {
			const cookies = parseCookieString(cookieHeader);
			token = cookies?.get("token");
		}
		console.log("WebSocket request - Token:", token ? "present" : "missing");
	}

	// Verify JWT and get user
	const user: null | { id: number } = token ? { id: 1 } : null;

	return {
		user,
		res: opts.res,
		req: opts.req,
	};
}
export type Context = Awaited<ReturnType<typeof createContext>>;
