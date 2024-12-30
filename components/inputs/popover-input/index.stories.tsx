import { FLIGHT_ORDER_OPTIONS } from '@/components/__mocks__/combos.mjs';
import type { Meta, StoryObj } from '@storybook/react';
import Component from '.';
// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/Input/popover',
  component: props => (
    <div className=" h-screen p-6 pb-10">
      <Component {...props} />
    </div>
  ),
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
  argTypes: {
    onValueSelected: (value: any) => console.log(value),
  },
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    options: FLIGHT_ORDER_OPTIONS,
    value: FLIGHT_ORDER_OPTIONS[0],
    labelIndex: 'name' as never,
    valueIndex: 'value' as never,
    onValueSelected: () => {},
  },
};
