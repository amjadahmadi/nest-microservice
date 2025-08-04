import { registerAs } from '@nestjs/config';

export interface RateLimitConfig {
  rateLimitWindow: string;
  rateLimitMax: string;
}

export const authConfig = registerAs(
  'rate-limit',
  (): RateLimitConfig => ({
    rateLimitWindow: process.env.RATE_LIMIT_WINDOW as string,
    rateLimitMax: process.env.RATE_LIMIT_MAX as string,
  }),
);
