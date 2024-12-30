export default function Loading() {
  return (
    <footer className="flex h-[90px] w-full items-center justify-between border-t-2 bg-white px-16">
      <div className="flex  items-center justify-start gap-24">
        {Array.from({ length: 4 }).map((_, inx) => (
          <div key={inx} className="flex flex-col gap-4 ">
            <span className="h-[30px] w-[60px] animate-pulse rounded-xl bg-slate-200"></span>
            <span className="h-[20px] w-[100px] animate-pulse rounded-xl bg-slate-200"></span>
            <span className="h-[20px] w-[100px] animate-pulse rounded-xl bg-slate-200"></span>
            <span className="h-[20px] w-[100px] animate-pulse rounded-xl bg-slate-200"></span>
            <span className="h-[20px] w-[100px] animate-pulse rounded-xl bg-slate-200"></span>
          </div>
        ))}
      </div>
      <div className="flex  animate-pulse flex-col items-center justify-end gap-2">
        <span className="h-[20px] w-full rounded-xl bg-slate-200"></span>
        <span className="h-[20px] w-full rounded-xl bg-slate-200"></span>
        <span className="h-[40px] w-full rounded-xl bg-slate-200"></span>
        <div className="flex  items-center justify-start gap-4">
          {Array.from({ length: 6 }).map((_, inx) => (
            <div key={inx} className="flex flex-col gap-4 ">
              <span className="h-[80px] w-[80px] animate-pulse rounded-xl bg-slate-200"></span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
