type Props = {};

const RefundRules = (props: Props) => {
  return (
    <div className="flex items-center justify-center px-4 py-8">
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">10% جریمه</h6>
        <small>از زمان صدور تا 1 ساعت قبل از حرکت</small>
      </div>
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">50% جریمه</h6>
        <small>از 1 ساعت قبل از حرکت تا 24 ساعت پس از حرکت</small>
      </div>
    </div>
  );
};

export default RefundRules;
