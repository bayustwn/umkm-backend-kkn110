import type { User } from './generated/prisma';

export type AppEnv = {
  Variables: {
    user: User;
  };
};
