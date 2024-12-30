import { UnleashClient } from 'unleash-proxy-client';

import {
  APP_NAME,
  ENVIRONMENT,
  UNLEASH_SERVER_API_URL,
} from '@/next.constants.mjs';

export const unleashConfig = new UnleashClient({
  url: UNLEASH_SERVER_API_URL,
  clientKey: 'proxy-client-key',
  refreshInterval: 60,
  appName: APP_NAME,
  environment: ENVIRONMENT,
});
