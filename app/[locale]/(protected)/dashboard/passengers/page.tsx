'use client';
import { USERS_DATA } from '@/components/__mocks__/users';
import BetterImage from '@/components/common/fallback-image';
import Result from '@/components/containers/result';
import SearchInput from '@/components/inputs/search-input';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import IvTable from '@/lib/grid/table';
import { Button } from '@/lib/shad/button';
import Modal from '@/lib/shad/extends/modal';
import date, { FORMATS } from '@/util/configs/date';
import { useDebounce } from '@reactuses/core';
import { ClientSideRowModelModule, ColDef } from 'ag-grid-community';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import UserInformation from './information';
const userdata = USERS_DATA(50);
export type row = (typeof userdata)[0];
const Dashboard = () => {
  const t = useTranslations('common');
  const { calendar, code } = useCurrentLocale();

  const [rowData, setRowData] = useState(userdata);
  const [SearchKeyword, setSearchKeyword] = useState<string>('');
  const debouncedValue = useDebounce(SearchKeyword, 1000);

  useEffect(() => {
    setRowData(userdata.filter(item => item.name.includes(debouncedValue)));
  }, [debouncedValue]);

  const [colDefs, setColDefs] = useState<ColDef<row>[]>([
    {
      field: 'fullname',
      headerName: 'نام',
      flex: 2,
      cellRenderer: ({ data }: { data: row }) => {
        return (
          <div className=" flex h-full items-center justify-start gap-2">
            <BetterImage
              className=" rounded-full"
              width={40}
              height={40}
              alt={data.name}
              src={data.profile}
            />
            {data.fullname}
          </div>
        );
      },
    },
    {
      field: 'phone',
      headerName: 'تلفن',
      flex: 1,
    },
    { field: 'nationalCode', headerName: 'کد ملی', flex: 1 },
    {
      field: 'birthdate',
      headerName: 'تاریخ تولد',
      flex: 1,
      cellRenderer: ({ data }: { data: row }) => {
        return date(data.birthdate)
          .calendar(calendar)
          .locale(code)
          .format(FORMATS.dayMonthFull);
      },
    },
    {
      field: 'gender',
      headerName: 'جنسیت',
      flex: 1,
      cellRenderer: ({ data }: { data: row }) => {
        return t(data.gender as any);
      },
    },
    {
      field: 'id',
      headerName: '',
      flex: 1,
      cellRenderer: ({ data }: { data: row }) => {
        return (
          <div className="flex h-full items-center justify-center gap-1 text-slate-400">
            <Modal
              className="px-4 py-4 max-sm:h-full sm:max-w-[780px]"
              Trigger={
                <Button
                  variant={'link'}
                  size={'icon'}
                  className="aspect-square p-1 text-slate-400"
                >
                  <Edit2 width={18} height={18} />
                </Button>
              }
            >
              <UserInformation user={data} />
            </Modal>
            <Button
              variant={'link'}
              size={'icon'}
              className="aspect-square p-1 text-base-error"
            >
              <Trash2 width={18} height={18} />
            </Button>
          </div>
        );
      },
    },
  ]);

  return (
    <main className="flex h-full flex-col gap-3 px-4 ">
      <h4>لیست مسافر ها</h4>
      <div className="grid h-full gap-2" style={{ gridAutoRows: 'auto 1fr' }}>
        <nav className="flex items-center justify-between">
          <SearchInput
            className=" "
            placeholder="نام هتل مورد نظر"
            onChange={val => setSearchKeyword(val.target.value)}
            value={SearchKeyword}
          />
          <Modal
            className="px-4 py-4 max-sm:h-full sm:max-w-[780px]"
            Trigger={
              <Button
                variant={'secondary'}
                className=" items-center gap-2 text-base-primary-7"
              >
                <Plus width={16} height={16} />
                افزودن مسافر جدید
              </Button>
            }
          >
            <UserInformation />
          </Modal>
        </nav>
        <Result
          currentPage={1}
          totalPages={5}
          className="grid h-full min-h-[500px]"
          style={{ gridAutoRows: 'auto 1fr auto' }}
        >
          <IvTable
            rowHeight={72}
            modules={[ClientSideRowModelModule]}
            rowData={rowData}
            columnDefs={colDefs}
            onGridReady={event => event.api.sizeColumnsToFit()}
          />
        </Result>
      </div>
    </main>
  );
};

export default Dashboard;
