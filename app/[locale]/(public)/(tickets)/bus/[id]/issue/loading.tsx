export default function Loading() {
  return (
    <div className="mx-auto flex h-[500px] max-w-[1000px] flex-col gap-2">
      <div className="bg-base-wal flex h-full w-full flex-col items-start justify-stretch gap-6 rounded-2xl px-4">
        <section className="flex w-full items-center justify-start gap-4">
          <span className="flex h-[40px] w-[40px] animate-pulse rounded-2xl bg-base-natural-1  "></span>
          <h5 className="h-[20px] w-[200px] animate-pulse rounded-2xl bg-base-natural-1"></h5>
          <span className="ms-auto flex h-[40px] w-[140px] animate-pulse rounded-2xl bg-base-natural-1  "></span>
          <span className="flex h-[40px] w-[140px] animate-pulse rounded-2xl bg-base-natural-1  "></span>
        </section>
        <section className="h-full  w-full animate-pulse rounded-2xl bg-base-natural-1"></section>
      </div>
      <div className="bg-base-wal flex h-full w-full flex-col items-start justify-stretch gap-6 rounded-2xl px-4">
        <section className="flex items-center justify-start gap-4">
          <span className="flex h-[40px] w-[40px] animate-pulse rounded-2xl bg-base-natural-1  "></span>
          <h5 className="h-[20px] w-[200px] animate-pulse rounded-2xl bg-base-natural-1"></h5>
        </section>
        <section className="h-full  w-full animate-pulse rounded-2xl bg-base-natural-1"></section>
      </div>
    </div>
  );
}
