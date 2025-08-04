import { Controller, Req, Res, All, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { JwtConditionalGuard } from './auth.guard';
import { RateLimitGuard } from './rate-limit.guard';

@Controller()
export class AppController {
  private readonly proxy: ReturnType<typeof createProxyMiddleware>;

  constructor(private readonly config: ConfigService) {
    const target =
      this.config.get('AUTH_SERVICE_URL') || 'http://auth-service:3001';

    this.proxy = createProxyMiddleware({
      target,
      changeOrigin: true,
      selfHandleResponse: false, // Let Express handle the stream
      pathRewrite: {
        '^/auth': '/auth', // Optional: ensures /auth stays /auth
      },
      // logLevel: 'silent', // set to 'debug' for verbose output
      onError: (err, req, res) => {
        console.error('❌ Proxy error:', err.message);
        if (!res.headersSent) {
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'Proxy error' }));
        }
      },
    } as any);
  }

  @All('auth/*')
  @UseGuards(JwtConditionalGuard, RateLimitGuard)
  handleAuth(@Req() req: Request, @Res() res: Response) {
    return this.proxy(req, res, () => {
      console.warn('⚠️ Proxy passed control back unexpectedly.');
      res.status(500).json({ message: 'Unhandled proxy case' });
    });
  }
}
