'use strict';
import { ROUTES } from './next.routes.mjs';

/**
 * This is used to verify if the current Website is running on a Development Environment
 */
export const APP_NAME = 'ivantravel-front';
export const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';
export const ENVIRONMENT = process.env.NODE_ENV;
export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const IVAN_PHONE = process.env.NEXT_PUBLIC_PHONE_NUMBER || '۰۲۱-۸۸-۹۹۵۴';

export const IS_QUERY_DEBUG = process.env.NEXT_PUBLIC_IS_QUERY_DEBUG && false;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
export const API_SWAGGER_PATH =
  process.env.NEXT_PUBLIC_API_SWAGGER_PATH ||
  'https://api.ivantravel.com/docs/api-docs.json';

//
export const UNLEASH_SERVER_API_URL =
  process.env.NEXT_PUBLIC_UNLEASH_SERVER_API_URL || '';

//
export const KEYCLOAK_CLIENT_ID =
  process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || '';
export const KEYCLOAK_CLIENT_SECRET =
  process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_SECRET || '';
export const KEYCLOAK_ISSUER = process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER || '';

/**
 * This is used for telling Next.js to do a Static Export Build of the Website
 *
 * This is used for static/without a Node.js server hosting, such as on our
 * legacy Website Build Environment on Node.js's DigitalOcean Droplet.
 *
 * Note that this is a manual Environment Variable defined by us during `npm run deploy`
 */
export const ENABLE_STATIC_EXPORT =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

/**
 * This is sample for constants regex
 */
export const JSON_EXTENSION_REGEX = /((\/)?(index))?\.json?$/i;

/**
 * The `localStorage` key to store the theme choice of `next-themes`
 *
 * This is what allows us to store user preference for theming
 */
export const THEME_STORAGE_KEY = 'theme';

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  APP_NAME,
  IS_DEVELOPMENT,
  ENVIRONMENT,
  BASE_URL,
  BASE_PATH,
  UNLEASH_SERVER_API_URL,
  KEYCLOAK_CLIENT_ID,
  KEYCLOAK_CLIENT_SECRET,
  KEYCLOAK_ISSUER,
  ENABLE_STATIC_EXPORT,
  JSON_EXTENSION_REGEX,
  THEME_STORAGE_KEY,
  ROUTES,
};
