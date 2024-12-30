import { PropsWithChildren, ReactNode } from 'react';

type Props = {
  gallery: ReactNode;
  content: ReactNode;
  suggestion: ReactNode;
  questions: ReactNode;
} & PropsWithChildren;

const Layout = ({ gallery, content, suggestion, questions }: Props) => {
  return (
    <>
      <section>{gallery}</section>
      <section className="container mx-auto flex w-full  flex-col gap-4 py-2 pt-8 lg:gap-12">
        {content}
        <hr id="four" className="opacity-0" />
        {questions}
        <hr id="five" className="opacity-0" />
        {suggestion}
      </section>
    </>
  );
};
export default Layout;
