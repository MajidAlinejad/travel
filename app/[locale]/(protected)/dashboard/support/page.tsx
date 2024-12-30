'use client';
import { USERS_DATA } from '@/components/__mocks__/users';
import BetterLink from '@/components/common/better-link';
import SuccessBadge, {
  GrayBadge,
  PurpleBadge,
} from '@/components/common/dash-components/badge';
import Result from '@/components/containers/result';
import SearchInput from '@/components/inputs/search-input';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import IvTable from '@/lib/grid/table';
import { Button } from '@/lib/shad/button';
import { ToggleGroup, ToggleGroupItem } from '@/lib/shad/toggle-group';
import date, { FORMATS } from '@/util/configs/date';
import { useDebounce } from '@reactuses/core';
import { ClientSideRowModelModule, ColDef } from 'ag-grid-community';
import { ArrowLeft, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const ticket = USERS_DATA(1)[0].ticket;
export type row = (typeof ticket)[0];
const Support = () => {
  const t = useTranslations('page.dashboard');
  const { calendar, code, hrefLang } = useCurrentLocale();

  const [rowData, setRowData] = useState(ticket);
  const [SearchKeyword, setSearchKeyword] = useState<string>('');
  const debouncedValue = useDebounce(SearchKeyword, 1000);

  const setFilter = (value: 'reviewing' | 'answered' | 'closed') => {
    if (value) {
      setRowData(ticket.filter(item => item.state === value));
    } else {
      setRowData(ticket);
    }
  };
  useEffect(() => {
    setRowData(ticket.filter(item => item.subject.includes(debouncedValue)));
  }, [debouncedValue]);

  const [colDefs, setColDefs] = useState<ColDef<row>[]>([
    {
      field: 'id',
      headerName: 'شماره',
      flex: 1 / 2,
      cellRenderer: ({ data }: { data: row }) => {
        return (
          <p className="text-purple-700">
            #{Number(data.id).toLocaleString(hrefLang)}
          </p>
        );
      },
    },
    {
      field: 'title',
      headerName: 'عنوان تیکت',
      flex: 1,
    },
    {
      field: 'state',
      headerName: 'وضعیت',
      flex: 1 / 2,
      cellRenderer: ({ data }: { data: row }) => {
        if (data.state === 'waiting') {
          return <GrayBadge>در انتظار پاسخ</GrayBadge>;
        }
        if (data.state === 'reviewing') {
          return <PurpleBadge>درحال بررسی</PurpleBadge>;
        }
        if (data.state === 'answered') {
          return <SuccessBadge>پاسخ داده شده</SuccessBadge>;
        }
        if (data.state === 'closed') {
          return <GrayBadge>بسته شده</GrayBadge>;
        }
      },
    },
    {
      field: 'date',
      headerName: 'تاریخ ساخت',
      flex: 1 / 2,
      cellRenderer: ({ data }: { data: row }) => {
        return (
          <p className="text-slate-400">
            {date(data.date)
              .calendar(calendar)
              .locale(code)
              .format(FORMATS.daymonthDAY)}
          </p>
        );
      },
    },
    {
      field: 'subject',
      headerName: 'موضوع',
      flex: 1,
      cellRenderer: ({ data }: { data: row }) => {
        return (
          <BetterLink
            variant={'link'}
            href={'support/' + data.id}
            className="h-0 text-purple-700"
          >
            {data.subject}
          </BetterLink>
        );
      },
    },
  ]);

  return (
    <section className="flex flex-col gap-6">
      <main className="flex h-full flex-col gap-3 px-4 ">
        <h4>درخواست پشتیبانی</h4>
        <div className="grid h-full gap-2" style={{ gridAutoRows: 'auto 1fr' }}>
          <SearchInput
            onChange={val => setSearchKeyword(val.target.value)}
            value={SearchKeyword}
            className=" "
            placeholder="جستجو تیکت ها"
          />
          <nav className="flex items-center justify-between pt-4">
            <div className="flex gap-4">
              <ToggleGroup
                onValueChange={value => setFilter(value as any)}
                type="single"
                className="h-[40px] flex-row-reverse justify-evenly gap-0 rounded-lg bg-base-wall bg-gray-200 px-1 py-1"
              >
                <ToggleGroupItem
                  className="h-full text-[13px] font-semibold text-slate-400 data-[state=on]:bg-white data-[state=on]:text-black"
                  value={'answered'}
                >
                  پاسخ داده شده
                </ToggleGroupItem>
                <ToggleGroupItem
                  value={'reviewing'}
                  className="h-full text-[13px] font-semibold text-slate-400 data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  در حال بررسی
                </ToggleGroupItem>
                <ToggleGroupItem
                  value={'closed'}
                  className="h-full text-[13px] font-semibold text-slate-400 data-[state=on]:bg-white data-[state=on]:text-black"
                >
                  بسته شده
                </ToggleGroupItem>
              </ToggleGroup>

              <Button className="gap-2 bg-base-wall" variant={'outline'}>
                <ArrowLeft />
                تازه ترین ها
              </Button>
            </div>
            <BetterLink
              href={'./support/new'}
              className="gap-2 bg-base-primary-8"
            >
              <Plus />
              افزودن تیکت جدید
            </BetterLink>
          </nav>
          <Result
            currentPage={1}
            totalPages={5}
            className="grid h-full min-h-[500px]"
            style={{ gridAutoRows: 'auto 1fr auto' }}
          >
            <IvTable
              modules={[ClientSideRowModelModule]}
              rowData={rowData}
              columnDefs={colDefs}
              onGridReady={event => event.api.sizeColumnsToFit()}
            />
          </Result>
        </div>
      </main>
    </section>
  );
};

export default Support;
