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

      <section className="flex flex-col gap-6 overflow-x-auto" id="second">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, inx) => (
            <span
              key={inx}
              className="h-[180px] w-full rounded-3xl bg-gray-200"
            ></span>
          ))}
        </div>
      </section>

      <section className=" w-full " id="third"></section>
    </main>
  );
}
