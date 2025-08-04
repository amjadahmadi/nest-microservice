import * as Joi from 'joi';
import { AuthConfig } from './auth.config';

export interface ConfigType {
  auth: AuthConfig;
}

export const appConfigSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production')
    .default('development'),
  AUTH_SERVICE_URL: Joi.string().required(),
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('60m'),
  RATE_LIMIT_WINDOW:Joi.string().default('60'),
  RATE_LIMIT_MAX:Joi.string().default('20'),
});
