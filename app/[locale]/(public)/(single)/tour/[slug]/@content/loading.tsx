export default function Loading() {
  return (
    <main className="flex flex-col gap-6">
      <section className="flex items-center justify-between gap-6">
        <div className="flex h-[80px] w-full flex-col gap-4">
          <span className="h-[30px] w-[150px] rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
        </div>
        <span className="h-[80px] w-[100px] rounded-3xl bg-gray-200"></span>
      </section>

      <main className="flex h-[200px] w-full grow items-center justify-stretch gap-2">
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
        <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
      </main>

      <section className="flex items-center justify-between gap-6">
        <div className="flex h-[200px] w-full flex-col gap-4">
          <span className="h-[30px] w-[150px] rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
          <span className="h-[20px] w-full rounded-3xl bg-gray-200"></span>
        </div>
      </section>
    </main>
  );
}
