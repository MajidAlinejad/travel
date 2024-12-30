'use client';
import Searchbox from '@/components/common/search-box';
import { Media } from '@/util/configs/responsive';
import { PropsWithChildren } from 'react';
import style from './search.module.scss';

type Props = {};

const HomeSearch = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Media greaterThanOrEqual="md" className="w-full max-w-[1300px] ">
        <Searchbox.MegaSearch>{children}</Searchbox.MegaSearch>
      </Media>
      <Media lessThan="md" className="w-full">
        <section className={style.mini}>
          <Curve />
          <section className={style.searchLinks}>
            <Searchbox.MiniSearch />
          </section>
        </section>
      </Media>
    </>
  );
};

export default HomeSearch;

function Curve() {
  return (
    <div className=" absolute left-0 -z-10 flex w-full -translate-y-1/2">
      <svg
        className="fill-base-wall"
        width="87"
        height="89"
        viewBox="0 0 87 89"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M47.8691 29.532L48.394 31.4681C53.1177 48.8887 68.9224 60.9864 86.9697 61H87V89H0V0H9.26318C27.3228 0 43.1426 12.1015 47.8691 29.532Z" />
      </svg>
      <div className="grow bg-base-wall"></div>

      <svg
        className="fill-base-wall"
        width="87"
        height="89"
        viewBox="0 0 87 89"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M39.1309 29.532L38.606 31.4681C33.8823 48.8887 18.0776 60.9864 0.0302734 61H0V89H87V0H77.7368C59.6772 0 43.8574 12.1015 39.1309 29.532Z" />
      </svg>
    </div>
  );
}
