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
					secure: false, // Correct for localhost
					sameSite: "lax", // Good for cross-origin localhost
					maxAge: 7 * 24 * 60 * 60,
					path: "/",
				});
				return { token: token };
			}
			throw new TRPCError({ code: "UNAUTHORIZED" });
		}),
	logout: publicProcedure.mutation(({ ctx }) => {
		ctx.res.clearCookie("token", { path: "/" });
		return { success: true };
	}),
});
