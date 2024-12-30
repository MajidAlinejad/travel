export default function Loading() {
  return (
    <section className="flex flex-col gap-2">
      <div className="h-[147px] animate-pulse rounded-2xl bg-slate-200"></div>
      <div className="flex h-[256px] w-full gap-4">
        <div className="h-[256px] w-full animate-pulse rounded-2xl bg-slate-200"></div>
        <div className="h-[256px] w-full animate-pulse rounded-2xl bg-slate-200"></div>
      </div>
      <div className="flex flex-col gap-2 rounded-3xl border p-4">
        <div className="h-[147px] animate-pulse rounded-2xl bg-slate-200"></div>
        <div className="h-[147px] animate-pulse rounded-2xl bg-slate-200"></div>
      </div>
    </section>
  );
}
