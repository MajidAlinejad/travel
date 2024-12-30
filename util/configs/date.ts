import dayjs from 'dayjs';
import en from 'dayjs/locale/en';
import fa from 'dayjs/locale/fa';
import calendar from 'dayjs/plugin/calendar';
import updateLocale from 'dayjs/plugin/updateLocale';
import utc from 'dayjs/plugin/utc';
import jalaliday from 'jalaliday';

const date = dayjs;
date.extend(calendar);
date.extend(jalaliday);
date.extend(utc);
date.locale(en);
date.locale(fa);
dayjs.extend(updateLocale);

dayjs.updateLocale('fa', {
  jmonths: [
    'فروردین',
    'اردیبهشت',
    'خرداد',
    'تیر',
    'مرداد',
    'شهریور',
    'مهر',
    'آبان',
    'آذر',
    'دی',
    'بهمن',
    'اسفند',
  ],
});

// eslint-disable-next-line import/no-anonymous-default-export
export default date;

export const FORMATS = {
  simple: 'YYYY-MM-DD',
  advanced: 'YYYY-MM-dddd',
  flatFull: 'HH:mm - YYYY-MM-DD',
  dayMonth: 'DD MMMM',
  daymonthDAY: 'dddd - MM/DD',
  daymonthD: 'd - MM/DD',
  dayMonthFull: 'dddd ، DD MMMM',
  dayMonthClockFull: 'dddd ، DD MMMM - HH:mm',
  clock: 'HH:mm',
};
