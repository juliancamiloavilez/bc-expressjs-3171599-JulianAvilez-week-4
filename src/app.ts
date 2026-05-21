import express from 'express';

import cors from 'cors';

import arcadeMachinesRoutes from './routes/arcadeMachines.routes';

import {
  morganMiddleware,
} from './config/logger';

import {
  notFound,
} from './middlewares/notFound';

import {
  errorHandler,
} from './middlewares/errorHandler';

const app = express();

app.use(cors());

app.use(express.json());

app.use(morganMiddleware);

app.use(
  '/api/v1/items',
  arcadeMachinesRoutes
);

app.use(notFound);

app.use(errorHandler);

export default app;