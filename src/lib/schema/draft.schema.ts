import { z } from "zod"

export const draftSchema = z.object({
    step: z.literal([0, 1, 2]),
    values: z.object({
        firstname: z.string(),
        lastname: z.string(),
        email: z.string(),
    }),
})