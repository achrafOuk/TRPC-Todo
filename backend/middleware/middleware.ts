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

export async function createContext({
	res,
	req,
	info,
}: {
	res: FastifyReply;
	req: FastifyRequest;
	info: any;
}) {
	let token: string | undefined;
	if (info && info.connectionParams?.cookie) {
		console.log("info:", info);
		token = parseCookieString(info.connectionParams.cookie)?.get("token");
		console.log("req cookies from ws:", token);
	} else token = req.cookies?.token;
	console.log("req cookies:", token);
	console.log("---------------------");
	const user: null | { id: number } = token ? { id: 1 } : null;
	return { res, req, user };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
