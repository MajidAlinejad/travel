import { Button } from '@/lib/shad/button';

type Props = {};

const Tags = (props: Props) => {
  const tags = ['رزرو-بلیط', 'رزرو-هتل', 'کیش', 'تهران-کیش'];

  return (
    <div className="flex w-full flex-col items-start justify-start gap-2">
      <h4>برچسب ها</h4>
      <div className="flex items-center justify-start gap-2">
        {tags.map(item => (
          <Button
            key={item}
            variant={'outline'}
            className="items-center gap-1 bg-white"
          >
            <span className="-mb-1 text-base-primary-5">#</span>
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Tags;
