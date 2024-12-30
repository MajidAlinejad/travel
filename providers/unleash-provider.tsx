'use client';

import type { FC, PropsWithChildren } from 'react';

import { FlagProvider } from '@unleash/nextjs';
import { unleashConfig } from '@/util/configs/unleash';

export const UnleashProvider: FC<PropsWithChildren> = ({ children }) => (
  <FlagProvider unleashClient={unleashConfig}>{children}</FlagProvider>
);
