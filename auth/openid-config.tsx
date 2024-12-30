/* eslint-disable @typescript-eslint/ban-ts-comment */
import { type AuthOptions } from 'next-auth';
import { type JWT } from 'next-auth/jwt';
import KeycloakProvider from 'next-auth/providers/keycloak';
import {
  KEYCLOAK_CLIENT_ID,
  KEYCLOAK_CLIENT_SECRET,
  KEYCLOAK_ISSUER,
} from '@/next.constants.mjs';

export const authOptions: AuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: KEYCLOAK_CLIENT_ID!,
      clientSecret: KEYCLOAK_CLIENT_SECRET!,
      issuer: KEYCLOAK_ISSUER!,
      authorization: {
        params: { scope: 'openid profile email offline_access' },
      },
    }),
  ],

  callbacks: {
    // async jwt({ token, account }) {
    //   if (account) {
    //     // Save the access token and refresh token in the JWT on the initial login
    //     token.id_token = account.id_token;
    //     token.provider = account.provider;
    //     token.access_token = account.access_token;
    //     token.expires_at = account.expires_at!;
    //     token.refresh_token = account.refresh_token;
    //     return token;
    //   } else if (Date.now() < token.expires_at * 1000) {
    //     // If the access token has not expired yet, return it
    //     console.log('REFRESH IN : ', token.expires_at);
    //     return token;
    //   } else {
    //     // If the access token has expired, try to refresh it
    //     console.log('TRY REFRESH');
    //     const newToken = await refreshAccessToken(token);
    //     return newToken;
    //   }
    // },
    // async session({ session, token }) {
    //   const { access_token } = token;
    //   if (access_token) {
    //     // Decode the access_token to access its payload
    //     const decodedToken = JSON.parse(atob(access_token.split('.')[1])); // Assuming the token is in JWT format
    //     const { lang } = decodedToken;
    //     session.user = {
    //       ...session.user,
    //       lang: lang?.toLowerCase() || 'fa',
    //     };
    //   }
    //   session.access_token = token.access_token;
    //   session.error = token.error;
    //   return session;
    // },
  },

  events: {
    async signOut({ token }: { token: JWT }) {
      if (token.provider === 'keycloak') {
        // const logOutUrl = new URL(
        //   `${KEYCLOAK_ISSUER}/protocol/openid-connect/logout`
        // );
        // logOutUrl.searchParams.set('id_token_hint', token.id_token!);
        // await fetch(logOutUrl);
      }
    },
  },
};

// async function refreshAccessToken(token: JWT) {
//   try {
//     const params: Record<string, string> = {
//       client_id: KEYCLOAK_CLIENT_ID!,
//       client_secret: KEYCLOAK_CLIENT_SECRET!,
//       grant_type: 'refresh_token',
//       refresh_token: token.refresh_token!,
//     };
//     // We need the `token_endpoint`.
//     const response = await fetch(
//       `${KEYCLOAK_ISSUER}/protocol/openid-connect/token`,
//       {
//         headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
//         body: new URLSearchParams(params).toString(),
//         method: 'POST',
//       }
//     );

//     const refreshToken: JWT = await response.json();

//     console.log('TOKEN :', token.expires_at);
//     console.log('REFRESH TOKEN :', refreshToken.expires_in);

//     if (!response.ok) throw refreshToken;

//     return {
//       ...token, // Keep the previous token properties
//       access_token: refreshToken.access_token,
//       expires_at: Math.floor(Date.now() / 1000 + refreshToken.expires_in!),
//       refresh_token: refreshToken.refresh_token ?? refreshToken.refresh_token,
//     };
//   } catch (error) {
//     console.error('Error refreshing access token', error);
//     // The error property will be used client-side to handle the refresh token error
//     return { ...token, error: 'RefreshAccessTokenError' as const };
//   }
// }
