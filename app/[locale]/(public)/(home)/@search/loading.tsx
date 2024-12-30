export default function Loading() {
  return (
    <main className="flex h-full min-h-[150px] w-full flex-col gap-2 ">
      <div className="flex items-center justify-start gap-2">
        <div className="h-[40px] w-[150px] animate-pulse rounded-3xl bg-slate-100"></div>
        <div className="h-[40px] w-[150px] animate-pulse rounded-3xl bg-slate-100"></div>
      </div>
      <div className="flex h-[80px] w-full grow items-center justify-stretch gap-2">
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-100"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-100"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-100"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-100"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-100"></div>
      </div>
    </main>
  );
}
