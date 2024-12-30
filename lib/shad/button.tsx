import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../utils';
const buttonVariants = cva(
  'inline-flex items-center justify-center cursor-pointer whitespace-nowrap rounded-[10px]  font-semibold ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          ' bg-base-primary-5 text-base-natural-0 hover:bg-base-primary-3 ',
        green: ' bg-base-green text-white hover:bg-base-success ',
        primary:
          ' bg-base-primary-5 border border-base-primary-6 shadow-md  text-neutral-50 hover:bg-base-primary-4/90',
        destructive:
          ' bg-red-500 text-neutral-50 hover:bg-red-500/90 dark:bg-red-900  dark:hover:bg-red-900/90',
        outline:
          ' border border-base-border text-base-typography bg-transparent hover:shadow-md hover:border-base-natural-2 ',
        secondary: ' bg-neutral-100 text-neutral-900 hover:bg-neutral-100/80  ',
        tab: '  text-neutral-900 hover:font-btn font-normal  aria-expanded:border-b-4 hover:border-b-4 hover:border-base-primary-2 rounded-none border-base-primary-5',
        ghost: ' hover:bg-base-natural hover:text-base-natural-9',
        link: ' text-neutral-900 underline-offset-4 hover:underline ',
        pale: ' !text-[#A0AEC0] bg-base-wall shadow rounded-lg data-[active="true"]:bg-base-primary-8.5 data-[active="true"]:!text-white',
        search:
          ' bg-transparent data-[active=true]:bg-base-wall data-[active=true]:shadow-xl data-[active=true]:text-base-typography  rounded-3xl text-base-mute ',
      },
      size: {
        default: ' min-h-10 px-4 py-2',
        sm: ' min-h-9 rounded-md px-1 text-sm ',
        lg: ' min-h-11 rounded-md px-8',
        icon: ' min-h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
