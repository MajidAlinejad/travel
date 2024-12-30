export default function Loading() {
  return (
    <nav className="flex h-[90px] w-full items-center justify-between border-b-2 bg-white px-16">
      <div className="flex  items-center justify-start gap-2">
        <span className="mx-4 h-[50px] w-[150px] animate-pulse rounded-xl bg-slate-200"></span>
        {Array.from({ length: 6 }).map((_, inx) => (
          <span
            key={inx}
            className="h-[40px] w-[80px] animate-pulse rounded-xl bg-slate-200"
          ></span>
        ))}
      </div>
      <div className="flex  animate-pulse items-center justify-end gap-2">
        <span className="h-[40px] w-[130px] rounded-xl bg-slate-200"></span>
        <span className="h-[40px] w-[130px] rounded-xl bg-slate-200"></span>
      </div>
    </nav>
  );
}
