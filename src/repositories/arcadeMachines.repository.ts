import { ArcadeMachine } from '../types';

let arcadeMachines: ArcadeMachine[] = [];

let currentId = 1;

export const arcadeMachinesRepository = {

  findAll() {

    return arcadeMachines;
  },

  findById(id: number) {

    return arcadeMachines.find(
      (m) => m.id === id
    );
  },

  create(
    data: Omit<ArcadeMachine, 'id'>
  ) {

    const newMachine = {
      id: currentId++,
      ...data,
    };

    arcadeMachines.push(newMachine);

    return newMachine;
  },
};