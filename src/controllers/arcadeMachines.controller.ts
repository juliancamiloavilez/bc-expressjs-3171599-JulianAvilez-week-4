import {
  Request,
  Response,
  NextFunction,
} from 'express';

import { z } from 'zod';

import {
  arcadeMachinesService,
} from '../services/arcadeMachines.service';

import {
  createArcadeMachineSchema,
} from '../schemas/arcadeMachine.schema';

const idSchema =
  z.coerce.number().int().positive();

export const arcadeMachinesController = {

  getAll(req: Request, res: Response) {

    const machines =
      arcadeMachinesService.getAll();

    res.json(machines);
  },

  getById(
    req: Request,
    res: Response,
    next: NextFunction
  ) {

    try {

      const parsedId =
        idSchema.safeParse(req.params.id);

      if (!parsedId.success) {

        return res.status(400).json({
          issues: parsedId.error.issues,
        });
      }

      const machine =
        arcadeMachinesService.getById(
          parsedId.data
        );

      res.json(machine);

    } catch (err) {

      next(err);
    }
  },

  create(
    req: Request,
    res: Response
  ) {

    const parsed =
      createArcadeMachineSchema.safeParse(
        req.body
      );

    if (!parsed.success) {

      return res.status(400).json({
        issues: parsed.error.issues,
      });
    }

    const machine =
      arcadeMachinesService.create(
        parsed.data
      );

    res.status(201).json(machine);
  },
};