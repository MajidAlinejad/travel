export default function Loading() {
  return (
    <div className="w-full px-4">
      <main className="mb-7 mt-5 grid h-[422px] w-full cursor-pointer grid-cols-4 gap-4 md:grid-cols-5 md:grid-rows-2 lg:mb-10 lg:mt-20 ">
        <div className="col-span-3 row-span-2 animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="animate-pulse rounded-3xl bg-slate-200"></div>
      </main>
    </div>
  );
}
