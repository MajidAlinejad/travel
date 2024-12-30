import { LoaderCircle } from 'lucide-react';

type Props = {};

const Spinner = (props: Props) => {
  return <LoaderCircle className="animate-spin duration-700 ease-linear" />;
};

export default Spinner;
