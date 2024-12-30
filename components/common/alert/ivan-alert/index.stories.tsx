import { Button } from '@/lib/shad/button';
import type { Meta, StoryObj } from '@storybook/react';
import { ArrowLeft } from 'lucide-react';
import Component from './index';

// import { fn } from '@storybook/test';

const meta = {
  title: 'Common/alert/ivan',
  component: props => (
    <div className="h-[500px] w-[500px]">{Component(props)}</div>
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
} satisfies Meta<typeof Component>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    type: 'Gray',
    action: (
      <Button className="gap-2 text-small" variant={'link'}>
        اطلاعات بیشتر
        <ArrowLeft width={18} height={18} />
      </Button>
    ),

    children: (
      <>
        به مبلغ نهایی تمامی تیکت ها
        <strong className="px-1">20%</strong>
        مالیات افزوده میشود .
      </>
    ),
  },
};

export const Warning: Story = {
  args: {
    type: 'Warning',
    action: (
      <Button className="gap-2 text-small" variant={'link'}>
        اطلاعات بیشتر
        <ArrowLeft width={18} height={18} />
      </Button>
    ),

    children: (
      <>
        به مبلغ نهایی تمامی تیکت ها
        <strong className="px-1">20%</strong>
        مالیات افزوده میشود .
      </>
    ),
  },
};

export const Info: Story = {
  args: {
    type: 'Info',
    action: (
      <Button className="gap-2 text-small" variant={'link'}>
        اطلاعات بیشتر
        <ArrowLeft width={18} height={18} />
      </Button>
    ),

    children: (
      <>
        به مبلغ نهایی تمامی تیکت ها
        <strong className="px-1">20%</strong>
        مالیات افزوده میشود .
      </>
    ),
  },
};

export const Success: Story = {
  args: {
    type: 'Success',
    action: (
      <Button className="gap-2 text-small" variant={'link'}>
        اطلاعات بیشتر
        <ArrowLeft width={18} height={18} />
      </Button>
    ),

    children: (
      <>
        به مبلغ نهایی تمامی تیکت ها
        <strong className="px-1">20%</strong>
        مالیات افزوده میشود .
      </>
    ),
  },
};
