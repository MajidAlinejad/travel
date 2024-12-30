'use client';
import { Hotel, HOTELS_MOCK } from '@/components/__mocks__/hotels';
import IvAlert from '@/components/common/alert/ivan-alert';
import BetterLink from '@/components/common/better-link';
import FlightCard from '@/components/common/cards/flight-cards';
import BetterImage from '@/components/common/fallback-image';
import StarsRates from '@/components/common/stars';
import Tags from '@/components/common/tags';
import TypographyDecription from '@/components/common/typography/description';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import IvTabs from '@/lib/shad/extends/tabs';
import { ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { ArrowLeft } from 'lucide-react';
import { ComponentProps, useMemo } from 'react';

export default function Content() {
  const data = HOTELS_MOCK[0];

  const tabs = useMemo<ComponentProps<typeof IvTabs>['tabs']>(
    () => [
      {
        title: 'info',
        content: (
          <div className="grid w-full grid-cols-3 gap-4 py-4 md:grid-cols-5">
            {Array.from({ length: 10 }).map((_, inx) => (
              <div key={inx} className="rounded-2xl bg-base-wall p-4 shadow-sm">
                <p>ضدعفونی</p>
                <small>نظافت دائم اتاق ها</small>
              </div>
            ))}
          </div>
        ),
        i18n: 'امکانات کلی',
      },
      {
        title: 'info2',
        content: <>امنیت و حفاظت</>,
        i18n: 'امنیت و حفاظت',
      },
      {
        title: 'info3',
        content: <>تفریح، سرگرمی</>,
        i18n: 'تفریح، سرگرمی',
      },
      {
        title: 'info4',
        content: <>حمل و نقل</>,
        i18n: 'حمل و نقل',
      },
      {
        title: 'info5',
        content: <>مراکز دیدنی</>,
        i18n: 'مراکز دیدنی',
      },
      {
        title: 'info6',
        content: <>خدمات نظافت</>,
        i18n: 'خدمات نظافت',
      },
      {
        title: 'info7',
        content: <>خدمات عمومی</>,
        i18n: 'خدمات عمومی',
      },
    ],
    []
  );
  return (
    <main className="flex flex-col gap-6">
      <section className="flex items-center justify-between">
        <HotelTitle {...data} />
        <ReservesPictures reviews={data.reviews} />
      </section>
      <section>
        <div className="flex w-full flex-col rounded-xl border bg-base-wall px-4 shadow-sm md:w-fit md:flex-row">
          <BetterLink href="#first" aria-expanded variant={'tab'}>
            نگاه کلی
          </BetterLink>

          <BetterLink href="#second" variant={'tab'}>
            برنامه پرواز
          </BetterLink>
          <BetterLink href="#third" variant={'tab'}>
            امکانات تور
          </BetterLink>
          <BetterLink href="#four" variant={'tab'}>
            برنامه تور
          </BetterLink>
          <BetterLink href="#five" variant={'tab'}>
            مراکز دیدنی گردشگری
          </BetterLink>
        </div>
      </section>
      <section className="flex flex-col gap-2 overflow-x-auto" id="first">
        <BlogTitle
          tag="درباره-تور"
          title="4 روزه به همراه پرواز، هتل و ترانسفر فرودگاهی"
        />
        <TypographyDecription>
          دبی آب و هوایی گرم و خشک دارد. تابستان‌های این شهر بسیار گرم و سوزان
          می‌شود، به همین دلیل بهترین زمان سفر به دبی، فصل‌های پاییز و زمستان
          هستند. در این زمان از سال، دبی آب و هوای خنک‌تر و مطلوب‌تری نسبت به
          سایر فصل‌ها دارد. آب‌وهوای دبی تاثیر زیادی روی قیمت تور این شهر دارد.
          در بهار و تابستان، با توجه به هوای بسیار گرم دبی، تعداد مسافران کمتر
          شده و قیمت تور دبی در این فصل‌ها ارزانتر می‌شود. به طوری که، حتی
          هتل‌های دبی برای جذب مسافر قیمت‌های خود را به طور قابل توجهی کاهش
          می‌دهند. بنابراین، اگر به دنبال تور دبی ارزان هستید، بهار و تابستان را
          برای سفر به این شهر انتخاب کنید.
        </TypographyDecription>
        <Tags />
      </section>

      <section className="flex flex-col gap-6 overflow-x-auto" id="second">
        <BlogTitle tag="جدول_زمانی" title="برنامه پرواز" />
        <div className="flex flex-col gap-4">
          {data.flights.map(item => (
            <FlightCard key={item.id} {...item} />
          ))}
        </div>
        <IvAlert
          type="Error"
          action={
            <BetterLink
              className="gap-2 text-small"
              variant={'link'}
              href={ROUTES.home}
            >
              تاریخ دلخواه
              <ArrowLeft width={18} height={18} />
            </BetterLink>
          }
        >
          امکان تغییر ساعت پرواز، بر اساس تاریخ درخواستی، وجود دارد.
        </IvAlert>
      </section>

      <section className=" w-full " id="third">
        <BlogTitle tag="ویژگی-ها" title="امکانات تور" />
        <IvTabs
          className="w-full overflow-x-auto"
          compact
          tabs={tabs}
          defaultValue={tabs[0].title}
        />
      </section>
    </main>
  );
}

function BlogTitle({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="flex flex-col gap-2 py-2 ">
      <p className="text-base-primary-6">#{tag}</p>
      <div className="flex items-center gap-4">
        <h5>{title}</h5>
        <span className=" grow border-b-2 border-base-primary-3"></span>
      </div>
    </div>
  );
}

function ReservesPictures({ reviews }: Pick<Hotel, 'reviews'>) {
  return (
    <div className="hidden h-full flex-col items-center gap-2 rounded-2xl border bg-base-wall px-2 py-4 shadow md:flex">
      <div className="flex -translate-x-[6px] items-center justify-center">
        {reviews.slice(0, 3).map((item, inx) => (
          <BetterImage
            className={clsx(
              ' rounded-full border border-base-primary-5 shadow-sm'
            )}
            style={{ transform: `translateX(${inx * 6}px)` }}
            key={item.user}
            alt={item.user}
            src={item.profileImage}
            width={35}
            height={35}
          />
        ))}
      </div>
      <p>{reviews?.length?.toLocaleString('fa-IR')} رزرو موفق</p>
    </div>
  );
}

function HotelTitle({ contributers, title, rate, about }: Hotel) {
  const { hrefLang } = useCurrentLocale();
  return (
    <div className="">
      <h4>{title}</h4>
      <small>{about}</small>
      <section className="flex items-center justify-start gap-4">
        <span className="text-link font-link  text-base-natural-5 ">
          (بر اساس {contributers?.toLocaleString(hrefLang)} نظر)
        </span>
        <StarsRates from={5} rate={rate} />
      </section>
    </div>
  );
}
