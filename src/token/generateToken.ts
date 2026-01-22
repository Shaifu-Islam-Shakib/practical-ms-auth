import jwt, { JwtPayload } from 'jsonwebtoken';

interface Payload {
  name: string;
  email: string;
}

// Define the structure of the decoded token by extending JwtPayload
interface DecodedToken extends JwtPayload, Payload {}

// Validate environment variables
const JWT_SECRET = process.env.SECRET;
const JWT_EXPIRES_IN = process.env.EXPIRES_IN || '1h';

if (!JWT_SECRET) {
  throw new Error('SECRET environment variable is required');
}

export const generateToken = (payload: Payload): string => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  } as jwt.SignOptions);
};

export const verifyToken = (token: string): DecodedToken | null => {
  try {
    const decodedToken = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256' as const]
    }) as DecodedToken;

    return decodedToken;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error verifying token:', errorMessage);
    return null;
  }
};