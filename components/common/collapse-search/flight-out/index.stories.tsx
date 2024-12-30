import { CITYS_LIST_MOCK } from '@/components/__mocks__/combos.mjs';
import type { Meta, StoryObj } from '@storybook/react';
import Component from '.';
// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/Search/Collapse/Type/Flight-Out',
  component: Component,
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
    defaultValue: {
      passenger: {
        adult: 1,
        baby: 0,
        child: 0,
      },
      range: ['2024-12-02', '2024-12-05'],
      destnation: CITYS_LIST_MOCK[0],
      source: CITYS_LIST_MOCK[1],
    },
  },
};
