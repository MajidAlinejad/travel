type Props = {};

const RefundRules = (props: Props) => {
  return (
    <div className="flex items-center justify-center px-4 py-8">
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">30% جریمه</h6>
        <small>از زمان صدور بلیط تا 12:00 ظهر 7 روز قبل از پرواز</small>
      </div>
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">40% جریمه</h6>
        <small>
          از 12:00 ظهر 7 روز قبل از پرواز تا 12:00 ظهر 3 روز قبل از پرواز
        </small>
      </div>
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">60% جریمه</h6>
        <small>
          از 12:00 ظهر 3 روز قبل از پرواز تا 12:00 ظهر 1 روز قبل از پرواز
        </small>
      </div>
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">70% جریمه</h6>
        <small>از 12:00 ظهر 1 روز قبل از پرواز تا 5 ساعت قبل از پرواز</small>
      </div>
      <div className="flex  w-full flex-col items-center justify-center">
        <h6 className="text-base-error">80% جریمه</h6>
        <small>از 5 ساعت قبل از پرواز به بعد</small>
      </div>
    </div>
  );
};

export default RefundRules;
