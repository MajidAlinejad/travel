export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="flex w-full max-w-[1000px] flex-col items-center justify-center gap-4 rounded-2xl bg-base-wall py-10 shadow-md ">
        <h3 className="h-[50px] w-full max-w-[200px] animate-pulse rounded-3xl bg-slate-200"></h3>
        <h5 className="h-[30px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></h5>
        <section className="flex h-[120px] w-full max-w-[500px] flex-col items-center justify-between rounded-3xl border p-4">
          <div className="flex  w-full max-w-[500px] items-center justify-between">
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
          </div>
          <div className="flex  w-full max-w-[500px] items-center justify-between">
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
          </div>
          <div className="flex  w-full max-w-[500px] items-center justify-between">
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
            <span className="h-[15px] w-full max-w-[150px] animate-pulse rounded-3xl bg-slate-200"></span>
          </div>
        </section>
        <div className="h-[40px] w-full max-w-[500px] animate-pulse rounded-lg bg-slate-200"></div>
        <div className="h-[40px] w-full max-w-[500px] animate-pulse rounded-lg bg-slate-200"></div>
      </div>
    </div>
  );
}
