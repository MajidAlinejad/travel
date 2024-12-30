export default function Loading() {
  return (
    <main className="flex h-[200px] w-full grow items-center justify-stretch gap-2">
      <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
      <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
      <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
      <div className="h-full basis-1/4 animate-pulse rounded-xl bg-slate-200"></div>
    </main>
  );
}
