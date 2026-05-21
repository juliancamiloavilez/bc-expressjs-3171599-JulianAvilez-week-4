import winston from 'winston';
import morgan from 'morgan';

const isProduction = process.env.NODE_ENV === 'production';

export const logger = winston.createLogger({
  level: isProduction ? 'warn' : 'http',

  format: isProduction
    ? winston.format.json()
    : winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),

  transports: [
    new winston.transports.Console(),
  ],
});

export const morganMiddleware = morgan('dev', {
  stream: {
    write: (message) => logger.http(message.trim()),
  },
});