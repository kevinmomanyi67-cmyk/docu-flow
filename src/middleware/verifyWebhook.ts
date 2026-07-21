import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

export const verifyGitHubSignature = (req: Request, res: Response, next: NextFunction) => {
  const signature = req.headers['x-hub-signature-256'] as string;
  const secret = process.env.GITHUB_WEBHOOK_SECRET;

  if (!secret) {
    return next();
  }

  if (!signature) {
    return res.status(401).json({ error: 'Missing webhook signature' });
  }

  const hmac = crypto.createHmac('sha256', secret);
  const digest = 'sha256=' + hmac.update(JSON.stringify(req.body)).digest('hex');

  if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest))) {
    next();
  } else {
    res.status(403).json({ error: 'Invalid webhook signature' });
  }
};