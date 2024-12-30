import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/test';
import SlideFastest from '@/components/common/slides/login/slide-fastest';
import SlideSuggest from '@/components/common/slides/login/slide-suggest';
import SlideSupport from '@/components/common/slides/login/slide-support';
import SlideUx from '@/components/common/slides/login/slide-ux';
import Component from '.';

const meta = {
  title: 'Layout/Login',
  component: props => (
    <div className=" h-screen p-6 pb-10">
      <Component {...props} />
    </div>
  ),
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
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    banner: [<SlideFastest />, <SlideSuggest />, <SlideSupport />, <SlideUx />],
    children: <>children</>,
  },
};
