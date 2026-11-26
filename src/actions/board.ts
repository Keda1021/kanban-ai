"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUserId } from "@/lib/session";
import { boardTitleSchema } from "@/lib/validations";

export async function createBoard(formData: FormData) {
    const userId = await requireUserId();
    const parsed = boardTitleSchema.safeParse(formData.get("title"));
    if (!parsed.success) return;

    await db.board.create({
        data: {
            title: parsed.data,
            ownerId: userId,
            columns: {
                create: [
                    { title: "To do", position: 1 },
                    { title: "Doing", position: 2 },
                    { title: "Done", position: 3 },
                ],
            },
        },
    });

    revalidatePath("/boards");
}

export async function deleteBoard(boardId: string) {
    const userId = await requireUserId();
    await db.board.deleteMany({ where: { id: boardId, ownerId: userId } });
    revalidatePath("/boards");
}