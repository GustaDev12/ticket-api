import 'dotenv/config';

export const AUTH_CONSTANTS = {
  secret: process.env.JWT_SECRET ?? '',
};
