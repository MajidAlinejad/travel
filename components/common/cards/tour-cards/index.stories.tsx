import { MOCKS } from '@/components/__mocks__/cards.mjs';
import type { Meta, StoryObj } from '@storybook/react';
import Component from './index';

// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/Card/Tour',
  component: props => <div className="">{Component(props)}</div>,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    direction: 'rtl',
  },
  args: {
    // onLogin: fn(),
    // onLogout: fn(),
    // // onCreateAccount: fn(),
  },
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    ...MOCKS.TOURS_MOCK(1)[0],
  },
};
