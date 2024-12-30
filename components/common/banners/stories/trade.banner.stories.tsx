import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/test';
import Banner from '../index';

const meta = {
  title: 'Common/Banner/TradeBanner',
  component: Banner.Login.TradeBanner,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
    direction: 'rtl',
  },
  args: {
    // onLogin: fn(),
    // onLogout: fn(),
    // // onCreateAccount: fn(),
  },
} satisfies Meta<typeof Banner.Login.TradeBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {},
};
