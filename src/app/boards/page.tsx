import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { db } from "@/lib/db";
import { createBoard, deleteBoard } from "@/actions/board";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
export const instant = false;



export default async function BoardsPage() {
    const session = await auth();
    if (!session?.user?.id) redirect("/login");

    const boards = await db.board.findMany({
        where: { ownerId: session.user.id },
        orderBy: { createdAt: "desc" },
    });

    return (
        <main className="mx-auto max-w-4xl space-y-6 p-8">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Board của {session.user.name}</h1>
                <form
                    action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/" });
                    }}
                >
                    <Button type="submit" variant="outline">Đăng xuất</Button>
                </form>
            </header>

            <form action={createBoard} className="flex gap-2">
                <Input name="title" placeholder="Tên board mới..." required maxLength={100} />
                <Button type="submit">Tạo board</Button>
            </form>

            {boards.length === 0 ? (
                <p className="text-muted-foreground">Chưa có board nào. Hãy tạo board đầu tiên!</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {boards.map((board) => (
                        <Card key={board.id}>
                            <CardHeader className="flex-row items-center justify-between gap-2">
                                <Link href={`/boards/${board.id}`} className="flex-1">
                                    <CardTitle className="hover:underline">{board.title}</CardTitle>
                                </Link>
                                <form action={deleteBoard.bind(null, board.id)}>
                                    <Button type="submit" variant="ghost" size="sm">Xóa</Button>
                                </form>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            )}
        </main>
    );
}