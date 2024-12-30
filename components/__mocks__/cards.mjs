'use strict';

import { ASSETS } from '@/next.image.mjs';
import { ROUTES } from '@/next.routes.mjs';
import { IC_Basket, IC_Home, IC_Sun } from 'ivan-icons';
import { BusFront } from 'lucide-react';
import { CITYS_LIST_MOCK } from './combos.mjs';

export const __Rand = (max, min, fix = true) =>
  fix
    ? Math.floor(Math.random() * (max - min + 1) + min)
    : Math.floor((Math.random() * (max - min + 1) + min) * 10) / 10;
export const CITYS_MOCK = [
  'پراگ',
  'بانکوک',
  'شفشاون',
  'پاریس',
  'آمستردام',
  'توکیو',
  'مادرید',
];

export const IRAN_FLIGHT_MOCK = [
  'ایران ایر',
  'ایران ایرتور',
  'آسمان',
  'ساها',
  'کیش',
  'ماهان',
  'کاسپین',
  'قشم',
  'چابهار',
  'زاگرس',
  'تابان',
  'آتا',
  'معراج',
  'سپهران',
  'پویا',
  'پارس',
  'کارون',
  'وارش',
  'فلای پرشیا',
  'آساجت',
];

export const TOUR_TYPE_MOCK = ['ریلی', 'هوایی', 'زمینی', 'دریایی'];

export const TOURS_MOCK = (count = 0) =>
  Array(count)
    .fill(1)
    .map((_, inx) => {
      const city = CITYS_MOCK[__Rand(6, 0)];
      return {
        id: inx,
        title: `تور ${TOUR_TYPE_MOCK[__Rand(3, 0)]} ${city}`,
        header: ASSETS.header,
        desc: 'استانبول بزرگترین شهر ترکیه و یکی از توریستی‌ترین شهرهای جهان است که در دو قاره آسیا و اروپا قرار دارد. این شهر جذابیتی جاودانه دارد. قدم زدن در میان آثار تاریخی به جا مانده از امپراتوری‌های مختلف، لذت بردن از کافه‌ و رستوران‌های متنوع در سرتاسر شهر، تجربه طعم غذاهای خیابانی، خرید در بازارهای مدرن و سنتی، آرامش در سواحل زیبا و هیجان تفریحات متنوع، استانبول را به مقصد محبوب گردشگران تبدیل کرده است.',
        image: `https://picsum.photos/id/${__Rand(200, 300)}/300/200`,
        best: __Rand(6, 1) % 2 === 0,
        price: __Rand(5, 0, false) * 10000000,
        rate: __Rand(4, 0, false),
        contributers: __Rand(30, 0),
        departureDate: new Date().toString(),
        returnDate: new Date().toString(),
        trakingNumber: __Rand(5465654564, 1),
        disable: __Rand(6, 1) % 2 === 0,
        city: city,
        tags: [
          {
            icon: <IC_Sun width={18} height={18} />,
            title: `${__Rand(6, 1)} روزه`,
          },
          {
            icon: <IC_Home width={18} height={18} />,
            title: `هتل ${__Rand(5, 1)} ستاره`,
          },
          {
            icon: <IC_Basket width={18} height={18} />,
            title: `وعده غذایی`,
          },
        ],
      };
    });

export const TOURS_INFO_MOCK = (count = 0) =>
  Array(count)
    .fill(1)
    .map((_, inx) => {
      const city = CITYS_MOCK[__Rand(6, 0)];
      return {
        id: inx,
        title: `تور ${__Rand(1, 30)} روزه ${city}؛ تجربه رویایی زندگی`,
        step: `روز ${inx + 1} - سفر ${city}`,
        image: `https://picsum.photos/1000/800?random=${__Rand(100, 0)}`,
        blur: `https://picsum.photos/100/100?random=${__Rand(100, 0)}`,
        link: ROUTES.home,
        visit: __Rand(5, 25),
        tags: ['تور'],
      };
    });

export const FLIGHT_MOCK = (count = 0) =>
  Array(count)
    .fill(1)
    .map((_, inx) => ({
      id: inx,
      title: `تور ${TOUR_TYPE_MOCK[__Rand(20, 0)]} ${CITYS_MOCK[__Rand(6, 0)]}`,
      best: __Rand(6, 1) % 2 === 0,
      price: __Rand(5, 0, false) * 10000000,
      disable: __Rand(6, 1) % 2 === 0,
      capicity: __Rand(15, 1),
      air: {
        title: `${IRAN_FLIGHT_MOCK[__Rand(20, 0)]}`,
        image: `https://picsum.photos/45/45?random=${__Rand(100, 0)}`,
      },
      source: {
        date: new Date().toString(),
        location: CITYS_LIST_MOCK[__Rand(15, 0)].name,
      },
      destenation: {
        date: new Date().toString(),
        location: CITYS_LIST_MOCK[__Rand(15, 0)].name,
      },
      tags: [
        {
          icon: <IC_Sun width={20} height={20} />,
          title: `${__Rand(6, 1)} روزه`,
        },
        {
          icon: <IC_Home width={20} height={20} />,
          title: `هتل ${__Rand(5, 1)} ستاره`,
        },
        {
          icon: <IC_Basket width={20} height={20} />,
          title: `وعده غذایی`,
        },
      ],
    }));

export const BUS_MOCK = (count = 0) =>
  Array(count)
    .fill(1)
    .map((_, inx) => ({
      id: inx,
      title: `تور ${TOUR_TYPE_MOCK[__Rand(20, 0)]} ${CITYS_MOCK[__Rand(6, 0)]}`,
      best: __Rand(6, 1) % 2 === 0,
      price: __Rand(5, 0, false) * 10000000,
      disable: __Rand(6, 1) % 2 === 0,
      capicity: __Rand(15, 1),
      air: {
        title: `${IRAN_FLIGHT_MOCK[__Rand(20, 0)]}`,
        image: `https://picsum.photos/45/45?random=${__Rand(100, 0)}`,
      },
      source: {
        date: new Date().toString(),
        location: CITYS_LIST_MOCK[__Rand(15, 0)].name,
      },
      destenation: {
        location: CITYS_LIST_MOCK[__Rand(15, 0)].name,
      },
      tags: [
        {
          icon: <BusFront width={20} height={20} />,
          title: `مان جدید(ویژه)`,
        },
      ],
    }));

export const MOCKS = {
  CITYS_MOCK,
  TOURS_MOCK,
  FLIGHT_MOCK,
  BUS_MOCK,
};
