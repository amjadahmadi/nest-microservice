import {
  Injectable,
  CanActivate,
  ExecutionContext,
  BadRequestException,
} from '@nestjs/common';
import rateLimit from 'express-rate-limit';
import { ConfigService } from '@nestjs/config';
import { RateLimitConfig } from 'config/rate-limit.config';
import { Request, Response } from 'express';
@Injectable()
export class RateLimitGuard implements CanActivate {
  private limiter;
  private readonly PUBLIC_PATHS = ['/auth/login', '/auth/register'];
  constructor(private readonly config: ConfigService) {
    this.limiter = rateLimit({
      windowMs:
        parseInt(
          config.get<RateLimitConfig>('rate-limit')?.rateLimitWindow ?? '20',
          10,
        ) * 1000,
      max: parseInt(
        config.get<RateLimitConfig>('rate-limit')?.rateLimitMax ?? '50',
        10,
      ),
      handler: () => {
        throw new BadRequestException('Too many requests');
      },
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const res = context.switchToHttp().getResponse<Response>();
    const path = req.originalUrl;
  
    if (this.PUBLIC_PATHS.includes(path)) {
      return true;
    }
  
    await new Promise((resolve, reject) => {
      this.limiter(req, res, (result) => {
        if (result instanceof Error) reject(result);
        else resolve(true);
      });
    });
    return true;
  }
}
