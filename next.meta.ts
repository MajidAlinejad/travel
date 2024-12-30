'use strict';

import type { Metadata } from 'next';

import _siteConfig from './meta/metadata.json' assert { type: 'json' };

export const metaConfig = _siteConfig as Metadata;
