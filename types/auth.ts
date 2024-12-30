import type { Session as NextSession, User as AuthUser } from 'next-auth';
import type { AdapterUser } from 'next-auth/adapters';
import type { JWT as AuthJWT } from 'next-auth/jwt';

export interface Session extends NextSession {
  accessToken: string | unknown;
  refreshToken: string | unknown;
}

export interface JWT extends AuthJWT {
  accessToken?: string | unknown;
  refreshToken?: string | unknown;
}

export interface SessionData {
  data: {
    accessToken: string | unknown;
    refreshToken: string | unknown;
    user: AuthUser | AdapterUser;
  } | null;
  status: 'authenticated' | 'loading' | 'unauthenticated';
}

export interface SessionResponse {
  session: Session | NextSession;
  user: AuthUser | AdapterUser;
  token: JWT;
}

export interface User extends AuthUser {
  accessToken: string;
  refreshToken: string;
}
