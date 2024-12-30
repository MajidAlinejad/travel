import type { Meta, StoryObj } from '@storybook/react';
import Component from '.';
// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/Fallback',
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
    alt: 'ALT',
    src: 'https://picsum.photos/id/200/300',
    width: 500,
    height: 500,
  },
};

export const NotFound: Story = {
  args: {
    alt: '',
    src: '',
    width: 500,
    height: 500,
  },
};
