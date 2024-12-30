import { IC_CloseSquareDuotoneLine } from 'ivan-icons';

type Props = {
  title: string;
  onRemove: () => void;
};

const Badge = ({ title, onRemove }: Props) => {
  return (
    <div className="flex h-[40px] w-auto items-center gap-2 rounded-full border px-4">
      <small>{title}</small>
      <IC_CloseSquareDuotoneLine
        onClick={() => onRemove()}
        className="hover:cursor-pointer"
      />
    </div>
  );
};

export default Badge;
