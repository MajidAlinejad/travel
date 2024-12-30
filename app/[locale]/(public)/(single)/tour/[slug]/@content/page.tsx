'use client';
import { TOURS_MOCK } from '@/components/__mocks__/cards.mjs';
import BetterLink from '@/components/common/better-link';
import TourCardMini from '@/components/common/cards/tour-cards/mini';
import Tags from '@/components/common/tags';
import TypographyDecription from '@/components/common/typography/description';
import { Button } from '@/lib/shad/button';
import clsx from 'clsx';
import { ArrowLeft } from 'lucide-react';

const data = TOURS_MOCK(1)[0];

type TourType = typeof data;
export default function Content() {
  const tours = TOURS_MOCK(4);

  return (
    <main className="flex flex-col gap-16">
      <section className="flex items-center justify-between">
        <TourTitle {...data} />
      </section>

      <section className="flex items-center justify-between gap-4 max-md:flex-col">
        {tours.map(tour => (
          <TourCardMini key={tour.id} {...tour} />
        ))}
      </section>
      <section className=" overflow-x-auto">
        <div className="flex w-full flex-col overflow-auto rounded-xl border bg-base-wall px-4 shadow-sm md:w-fit md:flex-row">
          <BetterLink href="#first" aria-expanded variant={'tab'}>
            نگاه کلی
          </BetterLink>
          <BetterLink href="#second" variant={'tab'}>
            شرایط و مدارک لازم برای تور استانبول
          </BetterLink>
          <BetterLink href="#third" variant={'tab'}>
            تور ترکیه استانبول ارزان
          </BetterLink>
          <BetterLink href="#four" variant={'tab'}>
            راهنمای خرید تور استانبول
          </BetterLink>
          <BetterLink href="#five" variant={'tab'}>
            قیمت تور استانبول
          </BetterLink>

          <BetterLink href="#five" variant={'tab'}>
            معرفی استانبول
          </BetterLink>
        </div>
      </section>
      <section className="flex flex-col gap-2 overflow-x-auto" id="first">
        <BlogTitle title="معرفی استانبول" grayscale />
        <TypographyDecription>
          استانبول، شهر پرجمعیت و توریستی ترکیه، دارای دو بخش آسیایی و اروپایی
          است که توسط پل بسفر به یکدیگر متصل شده‌اند. این شهر قدمتی 2500 ساله
          دارد و در قدیم با نام قسطنطنیه شناخته می‌شد. دین اکثریت مردم استانبول،
          اسلام و مذهب آنها سنی است. مناطق مختلف شهر، ترکیبی از سنت و مدرنیته در
          خود دارند. از مساجد و بناهای تاریخی گرفته تا مراکز خرید و تفریحات
          مدرن، این شهر را به مقصدی جذاب برای گردشگران دنیا با سلایق مختلف،
          تبدیل کرده است.
        </TypographyDecription>
        <Tags />
      </section>
    </main>
  );
}

function BlogTitle({
  tag,
  title,
  grayscale = false,
}: {
  tag?: string;
  title: string;
  grayscale?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 py-2 ">
      {tag && <p className="text-base-prim}ary-6">#{tag}</p>}
      <div className="flex items-center gap-4">
        <h5>{title}</h5>
        <span
          className={clsx(
            'grow border-b-2',
            !grayscale && 'border-base-primary-3'
          )}
        ></span>
      </div>
    </div>
  );
}

function TourTitle({ title, desc }: TourType) {
  return (
    <div className="">
      <div className="flex items-center justify-between">
        <h4 className="mb-4">{title}</h4>
        <Button
          variant={'link'}
          className="text-small font-semibold text-base-primary-6"
        >
          مشاهده تور ها
          <ArrowLeft className="ms-2 inline" />
        </Button>
      </div>
      <TypographyDecription>{desc}</TypographyDecription>
    </div>
  );
}
