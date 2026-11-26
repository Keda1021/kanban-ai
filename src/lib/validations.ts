import { z } from "zod";

export const boardTitleSchema = z.string().trim().min(1).max(100);