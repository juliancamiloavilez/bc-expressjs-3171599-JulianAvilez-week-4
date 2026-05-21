import { Router } from 'express';

import {
  arcadeMachinesController,
} from '../controllers/arcadeMachines.controller';

const router = Router();

router.get(
  '/',
  arcadeMachinesController.getAll
);

router.get(
  '/:id',
  arcadeMachinesController.getById
);

router.post(
  '/',
  arcadeMachinesController.create
);

export default router;