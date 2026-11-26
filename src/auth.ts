import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [Google],
    session: { strategy: "jwt" },
    pages: { signIn: "/login" },
    callbacks: {
        authorized({ auth }) {
            return !!auth?.user; // chỉ dùng cho các route khai báo trong proxy
        },
        session({ session, token }) {
            if (token.sub) session.user.id = token.sub; // id người dùng, dùng làm ownerId
            return session;
        },
    },
});