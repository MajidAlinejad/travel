import Image from 'next/image';
import { ComponentPropsWithRef } from 'react';
import { Bright } from './ivan/bright';
import { Full } from './ivan/full';
import Schema from './ivan/schema';
import { Simple } from './ivan/simple';

export type ImageProps = Partial<ComponentPropsWithRef<typeof Image>>;

const IvanLogo = {
  Full,
  Simple,
  Bright,
  Schema,
};
export default IvanLogo;
