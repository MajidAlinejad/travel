export default function Loading() {
  return (
    <main className="mx-auto flex h-full min-h-screen  max-w-[1200px] items-stretch gap-2">
      <aside className="flex h-full min-w-[300px] basis-1/4 flex-col gap-4   p-2">
        {Array.from({ length: 10 }).map((item, key) => (
          <div
            key={key}
            style={{ height: Math.ceil(Math.random() * 200) }}
            className="min-h-16  w-full animate-pulse rounded-xl border bg-slate-200 "
          ></div>
        ))}
      </aside>
      <section className="flex h-full grow flex-col gap-4 px-4 py-2">
        <div className="flex h-[150px] min-h-16 w-full animate-pulse   items-center justify-between gap-2 rounded-xl ">
          {Array.from({ length: 6 }).map((item, key) => (
            <div
              key={key}
              className="h-full  w-full animate-pulse rounded-xl border bg-slate-200"
            ></div>
          ))}
        </div>
        <div className="h-[20px] min-h-16  w-full animate-pulse rounded-xl border bg-slate-200 "></div>
        <div className="h-[10px]   w-full animate-pulse rounded-xl border bg-slate-200 "></div>

        <div className="flex flex-col gap-4 p-2 py-6">
          {Array.from({ length: 4 }).map((item, key) => (
            <div
              key={key}
              className="h-[200px] min-h-16  w-full animate-pulse rounded-xl border bg-slate-200 "
            ></div>
          ))}
        </div>
      </section>
    </main>
  );
}
