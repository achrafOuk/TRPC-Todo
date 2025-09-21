import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { publicProcedure, route } from "../utils/trpc";

export const AuthRoute = route({
	Login: publicProcedure
		.input(z.object({ email: z.string(), password: z.string() }))
		.mutation(({ input, ctx }) => {
			console.log("login input:", input);
			if (input.email === "achraf@trpc.com" && input.password === "123") {
				const token = "secret";
				ctx.res.setCookie("token", token, {
					httpOnly: true,
					path: "/",
					maxAge: 60 * 60,
					// sameSite: "strict",
					sameSite: "lax", // easier in dev
					secure: false,
					domain: "localhost", // ✅ force frontend domain
				});
				return { success: true };
			}
			throw new TRPCError({ code: "UNAUTHORIZED" });
		}),
});
