import { Request } from 'express';

export function getClientIp(req: Request): string {
  // Handle x-forwarded-for (could be string or string[])
  const xForwardedFor = req.headers['x-forwarded-for'];

  if (xForwardedFor) {
    console.log('xForwardedFor',xForwardedFor);
    if (Array.isArray(xForwardedFor)) {
      // If it's an array, take the first element and split it
      const firstEntry = xForwardedFor[0];
      const ips = firstEntry.split(',').map(ip => ip.trim());
      return ips[0];
    } else {
      // If it's a string, split it directly
      const ips = xForwardedFor.split(',').map(ip => ip.trim());
      return ips[0];
    }
  }

  return req.ip || req.socket.remoteAddress || '';
}

// Usage
// const ipAddress = getClientIp(req);
// const userAgent = req.headers['user-agent'] || '';