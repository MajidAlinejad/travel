type Props = {};

const DashSideLoading = (props: Props) => {
  return (
    <div className="h-full  overflow-hidden rounded-2xl">
      <div className="h-[100px] animate-pulse bg-slate-100"></div>
      <div className="mx-auto -mt-10 h-[95px] w-[95px] animate-pulse rounded-3xl bg-slate-200 shadow-2xl"></div>
      <div className="mx-auto mt-10 h-[20px] w-[50%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[10px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-10 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
      <div className="mx-auto mb-10 mt-5 h-[30px] w-[80%] animate-pulse rounded-3xl bg-slate-100 "></div>
    </div>
  );
};

export default DashSideLoading;
