import { __Rand, FLIGHT_MOCK } from '@/components/__mocks__/cards.mjs';

type IconLabel = {
  icon: string;
  label: string;
};

type Location = {
  country: string;
  city: string;
  point: [number, number];
  address: string;
};

type Room = {
  id: number;
  title: string;
  price: number;
  meal_plan: string[];
  features: IconLabel[];
};

type NearbyPlace = {
  place: string;
  distance: string;
  time_walk: string;
  time_drive: string;
};

type Review = {
  user: string;
  rating: number;
  comment: string;
  profileImage: string;
};

type RecommendedHotel = {
  title: string;
  price: number;
  stars: number;
};

type Policies = {
  check_in: string;
  check_out: string;
  extra_charge_info: string;
  id_requirement: string;
  special_requests: string;
};

type Facilities = {
  general: IconLabel[];
  room: IconLabel[];
  sports: IconLabel[];
  recreational: IconLabel[];
};

const flightmock = FLIGHT_MOCK(1);

export type Hotel = {
  id: number;
  title: string;
  gallery: { src: string; blur: string; alt: string; thumbnail: string }[];
  location: Location;
  rate: number;
  about: string;
  facilities: Facilities;
  rooms: Room[];
  nearby: NearbyPlace[];
  reviews: Review[];
  recommendedHotels: RecommendedHotel[];
  policies: Policies;
  contributers: number;
  flights: (typeof flightmock)[0][];
};

export const HOTELS_MOCK: Hotel[] = Array.from({ length: 10 }, (_, inx) => {
  const cityNames = [
    'تهران',
    'مشهد',
    'شیراز',
    'تبریز',
    'اصفهان',
    'کیش',
    'یزد',
    'رامسر',
    'بوشهر',
    'کرمان',
  ];
  const hotelNames = [
    'هتل اسپیناس پالاس',
    'هتل درویشی',
    'هتل چمران',
    'هتل شهریار',
    'هتل عباسی',
    'هتل ترنج',
    'هتل صفائیه',
    'هتل بام سبز',
    'هتل بوتیک بادگیر',
    'هتل ارگ',
  ];

  return {
    id: inx,
    title: hotelNames[inx],
    rate: __Rand(4, 0, false),
    contributers: __Rand(30, 0),
    gallery: Array.from({ length: 20 }, (_g, gindex) => {
      return {
        src: `https://picsum.photos/2400/1800?random=${__Rand(100, 0)}`,
        blur: `https://picsum.photos/80/60?grayscale&blur=2`,
        alt: hotelNames[__Rand(9, 0)],
        thumbnail: `https://picsum.photos/100/100?random=${__Rand(100, 0)}`,
      };
    }),
    location: {
      country: 'ir',
      city: cityNames[inx],
      point: [35.6892 + inx * 0.1, 51.389 - inx * 0.1],
      address: `خیابان اصلی ${cityNames[inx]}, پلاک ${inx + 1}`,
    },
    about: `${hotelNames[inx]} یکی از معروف‌ترین هتل‌های ${cityNames[inx]} می‌باشد که با امکاناتی خاص و ویژه میزبان مهمانان خود است.`,
    facilities: {
      general: [
        { icon: 'restaurant', label: 'رستوران' },
        { icon: 'meeting_room', label: 'سالن همایش' },
        { icon: 'local_mall', label: 'فروشگاه' },
        { icon: 'wifi', label: 'وای‌فای رایگان' },
        { icon: 'airport_shuttle', label: 'ترانسفر فرودگاهی' },
        { icon: 'local_parking', label: 'پارکینگ' },
      ],
      room: [
        { icon: 'smoke_free', label: 'اتاق سیگار ممنوع' },
        { icon: 'tv', label: 'تلویزیون' },
        { icon: 'mini_bar', label: 'مینی‌بار' },
        { icon: 'ac_unit', label: 'تهویه مطبوع' },
        { icon: 'lock', label: 'صندوق امانات' },
      ],
      sports: [
        { icon: 'pool', label: 'استخر' },
        { icon: 'fitness_center', label: 'باشگاه' },
      ],
      recreational: [
        { icon: 'spa', label: 'مرکز اسپا' },
        { icon: 'golf_course', label: 'زمین گلف' },
      ],
    },
    rooms: [
      {
        id: inx,
        title: 'اتاق دو تخته',
        price: 1000000 + inx * 100000,
        meal_plan: ['صبحانه'],
        features: [
          { icon: 'tv', label: 'تلویزیون' },
          { icon: 'mini_bar', label: 'مینی‌بار' },
          { icon: 'ac_unit', label: 'تهویه مطبوع' },
        ],
      },
      {
        id: inx + 10,
        title: 'سوئیت رویال',
        price: 3000000 + inx * 150000,
        meal_plan: ['صبحانه', 'ناهار'],
        features: [
          { icon: 'bathtub', label: 'جکوزی' },
          { icon: 'kitchen', label: 'آشپزخانه' },
        ],
      },
    ],
    nearby: [
      {
        place: 'پارک مرکزی',
        distance: '500 متر',
        time_walk: '5 دقیقه',
        time_drive: '2 دقیقه',
      },
      {
        place: 'بازار بزرگ',
        distance: '1 کیلومتر',
        time_walk: '10 دقیقه',
        time_drive: '4 دقیقه',
      },
      {
        place: 'موزه تاریخی',
        distance: '2 کیلومتر',
        time_walk: '20 دقیقه',
        time_drive: '8 دقیقه',
      },
    ],
    reviews: [
      {
        user: 'محمد',
        profileImage: `https://picsum.photos/id/${150 + __Rand(9, 0)}/100/100`,
        rating: 4.2,
        comment: `${hotelNames[inx]} عالی بود و خدمات بسیار خوبی داشت.`,
      },
      {
        user: 'علی',
        profileImage: `https://picsum.photos/id/${150 + __Rand(9, 0)}/100/100`,
        rating: 3.5,
        comment: 'هتل از نظر تمیزی خوب بود ولی امکانات بیشتری نیاز دارد.',
      },
      {
        user: 'زهرا',
        profileImage: `https://picsum.photos/id/${150 + __Rand(9, 0)}/100/100`,
        rating: 3.5,
        comment: 'هتل از نظر تمیزی خوب بود ولی امکانات بیشتری نیاز دارد.',
      },
    ],
    recommendedHotels: [
      {
        title: 'هتل هما',
        price: 800000 + inx * 50000,
        stars: 4,
      },
      {
        title: 'هتل پارسیان',
        price: 1150000 + inx * 70000,
        stars: 5,
      },
    ],
    flights: FLIGHT_MOCK(3),
    policies: {
      check_in: '14:00',
      check_out: '12:00',
      extra_charge_info: 'هزینه‌های اضافی ممکن است اعمال شود.',
      id_requirement: 'کارت شناسایی و کارت اعتباری نیاز است.',
      special_requests:
        'درخواست‌های ویژه ممکن است اعمال هزینه اضافی داشته باشند.',
    },
  };
});
