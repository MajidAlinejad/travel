import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/test';
import FlightOut from '../flight-out';
import Component from '../index';

const meta = {
  title: 'Common/Search/Desktop',
  component: () => {
    return (
      <div className="py-[100px]">
        <Component.MegaSearch>
          <FlightOut onSubmit={data => console.log(data)} />
        </Component.MegaSearch>
      </div>
    );
  },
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
  args: {},
};
