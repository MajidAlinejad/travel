export default function Loading() {
  return (
    <>
      <div className="flex h-[250px] flex-col-reverse items-stretch justify-stretch gap-4 py-4 lg:flex-row">
        <div className="bg-base-wal flex h-full w-full flex-col items-start justify-stretch gap-6 rounded-2xl px-4">
          <section className="flex items-center justify-start gap-4">
            <span className="flex h-[40px] w-[40px] animate-pulse rounded-2xl bg-base-natural-1  "></span>
            <h5 className="h-[20px] w-[200px] animate-pulse rounded-2xl bg-base-natural-1"></h5>
          </section>
          <section className="h-full  w-full animate-pulse rounded-2xl bg-base-natural-1"></section>
        </div>
        <span className="h-full w-full min-w-[330px] animate-pulse rounded-2xl bg-base-natural-1 lg:max-w-[330px]"></span>
      </div>
    </>
  );
}
