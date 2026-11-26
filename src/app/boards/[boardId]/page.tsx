import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
export const instant = false;


export default async function BoardPage({
    params,
}: {
    params: Promise<{ boardId: string }>;
}) {
    const { boardId } = await params;
    const userId = await requireUserId();

    const board = await db.board.findFirst({
        where: { id: boardId, ownerId: userId },
        include: {
            columns: {
                orderBy: { position: "asc" },
                include: { cards: { orderBy: { position: "asc" } } },
            },
        },
    });

    if (!board) notFound();

    return (
        <main className="space-y-6 p-8">
            <div className="flex items-center gap-4">
                <Link href="/boards" className="text-sm text-muted-foreground hover:underline">
                    ← Quay lại
                </Link>
                <h1 className="text-2xl font-bold">{board.title}</h1>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4">
                {board.columns.map((column) => (
                    <section key={column.id} className="w-72 shrink-0 rounded-lg bg-muted p-3">
                        <h2 className="mb-3 font-semibold">{column.title}</h2>
                        <div className="space-y-2">
                            {column.cards.map((card) => (
                                <div key={card.id} className="rounded-md bg-background p-3 shadow-sm">
                                    {card.title}
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    );
}