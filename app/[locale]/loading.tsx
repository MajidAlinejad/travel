import Banners from './(public)/(home)/@banners/loading';
import Begin from './(public)/(home)/@begin/loading';
import Head from './(public)/(home)/@head/loading';
import Latest from './(public)/(home)/@latest/loading';
import Perfect from './(public)/(home)/@perfect/loading';
import Questions from './(public)/(home)/@questions/loading';
import Search from './(public)/(home)/@search/loading';
import Services from './(public)/(home)/@services/loading';
import Specials from './(public)/(home)/@specials/loading';
import Ticket from './(public)/(home)/@ticket/loading';

export default function Loading() {
  return (
    <main className="flex w-full flex-col gap-6">
      <Head />
      <section className="container mx-auto flex flex-col items-center justify-center gap-8">
        <div className="z-10 -mb-4 -mt-20 flex w-full max-w-[800px] items-center justify-center rounded-2xl border bg-white p-6">
          <Search />
        </div>
        <Services />
        <Begin />
        <Perfect />
        <Latest />
        <Banners />
        <Specials />
        <Ticket />
        <Questions />
      </section>
    </main>
  );
}
