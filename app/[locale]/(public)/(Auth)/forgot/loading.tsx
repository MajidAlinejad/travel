'use client';

import Spinner from '@/lib/shad/spinner';

export default function Loading() {
  return (
    <main className="grid h-full grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center px-10 py-8">
        <div className="flex w-full items-start ">
          <div className="h-12 w-[100px] animate-pulse rounded-lg bg-slate-100"></div>
        </div>
        <div className="flex h-full w-full flex-col gap-6 px-16 py-32">
          <span className="h-5 w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-3 w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-[48] w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-[48] w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-[48] w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-[48] w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-[48] w-full animate-pulse rounded-lg bg-slate-100"></span>
          <span className="h-5 w-full animate-pulse rounded-lg bg-slate-100"></span>
        </div>
      </div>
      <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-base-primary-3 to-base-primary-8">
        <Spinner />
      </div>
    </main>
  );
}
