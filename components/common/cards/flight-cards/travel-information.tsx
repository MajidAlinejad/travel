type Props = {};

const TravelInformation = (props: Props) => {
  return (
    <div className="flex items-center gap-2 px-3 py-6">
      <div className="grid grid-cols-4 gap-4">
        <div className="font-en-number flex flex-col">
          <span className="text-btn font-semibold">شماره پرواز</span>
          <span className="text-link font-link">960</span>
        </div>
        <div className="flex flex-col">
          <span className="text-btn font-semibold">کلاس کابین</span>
          <span className="text-link font-link">اکونومی</span>
        </div>
        <div className="flex flex-col">
          <span className="text-btn font-semibold">مدل هواپیما</span>
          <span className="text-link font-link">Boeing MD-87</span>
        </div>
        <div className="flex flex-col">
          <span className="text-btn font-semibold">مقدار بار مجاز</span>
          <span className="text-link font-link">20 کیلوگرم</span>
        </div>
        <div className="flex flex-col">
          <span className="text-btn font-semibold">ترمینال</span>
          <span className="text-link font-link">
            فرودگاه مهرآباد - ترمینال 2
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-btn font-semibold">نوع پرواز</span>
          <span className="text-link font-link">سیستمی</span>
        </div>
      </div>
    </div>
  );
};

export default TravelInformation;
