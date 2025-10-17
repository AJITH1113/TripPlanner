import NextAuth from "next-auth";
import github from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
export const {auth,handlers,signIn,signOut} = NextAuth({
  providers: [github],
  adapter: PrismaAdapter(prisma),
});
