import { z } from 'zod';

export const createArcadeMachineSchema = z.object({

  name: z.string().min(1).trim(),

  game: z.string().min(1).trim(),

  tokensRequired:
    z.number().int().positive(),

  available: z.boolean(),

  lastMaintenance:
    z.string().optional(),
});

export const updateArcadeMachineSchema =
  createArcadeMachineSchema.partial();