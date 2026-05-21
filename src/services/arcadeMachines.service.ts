import { AppError } from '../errors/AppError';

import {
  arcadeMachinesRepository,
} from '../repositories/arcadeMachines.repository';

export const arcadeMachinesService = {

  getAll() {

    return arcadeMachinesRepository.findAll();
  },

  getById(id: number) {

    const machine =
      arcadeMachinesRepository.findById(id);

    if (!machine) {

      throw new AppError(
        404,
        'Machine not found'
      );
    }

    return machine;
  },

  create(data: any) {

    return arcadeMachinesRepository.create(data);
  },
};