export default function Loading() {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {Array.from({ length: 9 }).map((_, inx) => (
        <span key={inx} className="flex animate-pulse flex-col gap-2">
          <h6 className="h-[30px] w-[100px] rounded-2xl bg-gray-200"></h6>
          <div className="h-[20px] rounded-2xl bg-gray-200"></div>
          <div className="h-[20px] rounded-2xl bg-gray-200"></div>
        </span>
      ))}
    </section>
  );
}
