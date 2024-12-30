'use client';
import { Button } from '@/lib/shad/button';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { PropsWithChildren, ReactNode, useState } from 'react';

export default function BlockCollapsable({
  title,
  children,
}: { title: ReactNode } & PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <section
      className={clsx(
        'flex flex-col gap-4 ',
        isOpen && 'border-b border-base-border pb-8 pt-2'
      )}
    >
      <div className="flex items-center justify-between">
        <h6 className="text-btn font-btn text-base-natural-7 ">{title}</h6>
        <Button
          variant={'ghost'}
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          className="aspect-square rounded-full p-1"
        >
          <ChevronDown
            className={clsx(
              !isOpen && 'rotate-180',
              'transition-all duration-200'
            )}
          />
        </Button>
      </div>
      {isOpen && children}
    </section>
  );
}
