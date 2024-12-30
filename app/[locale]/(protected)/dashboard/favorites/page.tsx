import DashEmpty from '@/components/common/dash-components/empty';

const Dashboard = () => {
  return (
    <main className="p-4">
      <h4>لیست علاقه مندی ها</h4>
      <DashEmpty string="لیست علاقه‌مندی‌های شما خالی است." />
    </main>
  );
};

export default Dashboard;
