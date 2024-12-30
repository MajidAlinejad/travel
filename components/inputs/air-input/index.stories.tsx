import { IRAN_AIRPORTS_LIST_MOCK } from '@/components/__mocks__/combos.mjs';
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Component from '.';
// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/Input/Air',
  component: props => {
    const [flightType, setFlightType] = useState([IRAN_AIRPORTS_LIST_MOCK[0]]);

    return (
      <div className=" h-screen p-6 pb-10">
        <Component
          {...props}
          options={IRAN_AIRPORTS_LIST_MOCK}
          value={flightType}
          labelIndex={'name'}
          valueIndex={'id'}
          rateIndex="rate"
          imageIndex="image"
          onValueSelected={value => setFlightType(value)}
        />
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
  argTypes: {},
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {} as any,
};
