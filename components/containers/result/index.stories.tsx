import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/test';
import Footer from './index';

const meta = {
  title: 'Layout/Result',
  component: Footer,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
  args: {
    // onLogin: fn(),
    // onLogout: fn(),
    // // onCreateAccount: fn(),
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    currentPage: 5,
    title: 'title',
    totalPages: 10,
    children: (
      <>
        <p>edge</p>
        <p>measure</p>
        <p>sister</p>
        <p>forget</p>
        <p>rocket</p>
        <p>experiment</p>
        <p>diameter</p>
      </>
    ),
  },
};
