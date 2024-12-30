import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import * as React from 'react';

import { Button, ButtonProps, buttonVariants } from '@/lib/shad/button';
import { cn } from '@/lib/utils';

const Pagination = ({ className, ...props }: React.ComponentProps<'nav'>) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn(
      'mx-auto flex w-full justify-center md:justify-between',
      className
    )}
    {...props}
  />
);
Pagination.displayName = 'Pagination';

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'ul'>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn('flex flex-row-reverse items-center gap-2', className)}
    {...props}
  />
));
PaginationContent.displayName = 'PaginationContent';

const PaginationCount = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<'span'> & {
    count: string;
  }
>(({ className, count, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn('flex  items-center gap-1', className)}
      {...props}
    >
      <p className="font-btn text-base-natural-4">تعداد نتایج:</p>
      <p className="font-link ">{count} مورد</p>
    </span>
  );
});
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<'li'>
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    className={cn('md:h-[28px] md:w-[28px]', 'h-[50px] w-[50px]', className)}
    {...props}
  />
));
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, 'size'> &
  React.ComponentProps<typeof Button>;
const PaginationLink = ({
  className,
  isActive,
  size = 'icon',
  ...props
}: PaginationLinkProps) => (
  <Button
    aria-current={isActive ? 'page' : undefined}
    data-active={isActive}
    className={cn(
      buttonVariants({
        variant: 'pale',
        size,
      }),
      'text-small font-link md:max-h-[28px] md:min-h-[28px] md:min-w-[28px] md:max-w-[28px]',
      'max-h-[50px] min-h-[50px] min-w-[50px] max-w-[50px]',
      className
    )}
    {...props}
  />
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn('aspect-square h-[28px] w-[28px] gap-1 p-0', className)}
    {...props}
  >
    <ChevronLeft width={16} height={16} />
  </PaginationLink>
);
PaginationPrevious.displayName = 'PaginationPrevious';

const PaginationNext = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn('aspect-square h-[28px] w-[28px] gap-1 p-0 ', className)}
    {...props}
  >
    <ChevronRight width={16} height={16} />
  </PaginationLink>
);
PaginationNext.displayName = 'PaginationNext';

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => (
  <span
    aria-hidden
    className={cn(
      buttonVariants({
        variant: 'pale',
      }),
      'p-0 text-small font-small md:max-h-[28px] md:min-h-[28px] md:min-w-[28px] md:max-w-[28px]',
      'max-h-[50px] min-h-[50px] min-w-[50px] max-w-[50px]',
      className
    )}
    {...props}
  >
    <MoreHorizontal width={14} height={14} />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

export {
  Pagination,
  PaginationContent,
  PaginationCount,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
