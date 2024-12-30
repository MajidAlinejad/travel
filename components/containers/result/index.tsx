import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import {
  Pagination,
  PaginationContent,
  PaginationCount,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/lib/shad/pagination';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/lib/shad/select';
import clsx from 'clsx';
import { ComponentProps, PropsWithChildren, ReactNode, useMemo } from 'react';

type Props = {
  title?: string;
  action?: ReactNode;
  defaultSize?: number;
  totalPages: number;
  currentPage: number;
  onValueChange?(value: string): void;
};

const Result = ({
  title,
  action,
  children,
  defaultSize: defaultValue = 10,
  onValueChange,
  currentPage,
  totalPages,
  ...props
}: Props & PropsWithChildren & ComponentProps<'div'>) => {
  const space = 2;
  const locale = useCurrentLocale();
  const end =
    currentPage + space < totalPages ? totalPages : currentPage + space;
  const begin = currentPage - space - 1 <= 0 ? 0 : currentPage - space - 1;

  const length = 4;
  const pages = useMemo(() => {
    return Array.from({ length: length }).map((_, inx) => begin + inx + 1);
  }, [currentPage, totalPages]);
  return (
    <div {...props} className={clsx('w-full', props.className)}>
      <div className="flex items-center justify-between">
        <h5>{title}</h5>
        {action}
      </div>
      <section className={clsx('py-2 pb-4')}>{children}</section>
      <Pagination>
        <PaginationCount
          count={(118).toLocaleString(locale.hrefLang)}
          className=" max-md:hidden"
        />
        <PaginationContent>
          <div className="flex flex-row-reverse items-start gap-2 md:border-s md:ps-2">
            <PaginationItem>
              <PaginationPrevious
                disabled={currentPage <= 1}
                onClick={() => console.log('prev')}
              />
            </PaginationItem>
            {pages.map((data, inx) => (
              <PaginationItem key={data}>
                <PaginationLink
                  onClick={() => console.log(data)}
                  disabled={data > totalPages}
                  isActive={data === currentPage}
                >
                  {data.toLocaleString(locale.hrefLang)}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem className="">
              <PaginationNext
                disabled={currentPage >= totalPages}
                onClick={() => console.log('next')}
              />
            </PaginationItem>
          </div>
          <Select
            onValueChange={onValueChange}
            defaultValue={defaultValue.toString()}
          >
            <div className="flex items-center justify-center gap-1 max-md:hidden">
              <p className="text-base-natural-4">تعداد نمایش</p>
              <SelectTrigger className="h-[36px] w-[60px] rounded-lg  ">
                <SelectValue />
              </SelectTrigger>
            </div>
            <SelectContent
              defaultValue={defaultValue.toString()}
              className=" max-md:hidden"
            >
              <SelectGroup>
                <SelectItem value="10">
                  {(10).toLocaleString(locale.hrefLang)}
                </SelectItem>
                <SelectItem value="20">
                  {(20).toLocaleString(locale.hrefLang)}
                </SelectItem>
                <SelectItem value="30">
                  {(30).toLocaleString(locale.hrefLang)}
                </SelectItem>
                <SelectItem value="50">
                  {(50).toLocaleString(locale.hrefLang)}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default Result;
