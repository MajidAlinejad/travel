export default function Loading() {
  return (
    <div className="w-full px-4">
      <main className=" grid h-[500px] w-full cursor-pointer grid-cols-9 gap-4 ">
        <div className="col-span-2 animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="col-span-3 animate-pulse rounded-3xl bg-slate-200"></div>
        <div className="col-span-4 animate-pulse rounded-3xl bg-slate-200"></div>
      </main>
    </div>
  );
}
