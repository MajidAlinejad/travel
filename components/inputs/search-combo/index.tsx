import { HOTLES_MOCK_OPTION } from '@/components/__mocks__/combos.mjs';
import { useDebounce } from '@reactuses/core';
import clsx from 'clsx';
import { useRef, useState } from 'react';
import SearchInput from '../search-input';

type Props = {};

const SearchCombo = (props: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedValue = useDebounce(value, 1000);
  const [result, setResult] = useState<(typeof HOTLES_MOCK_OPTION)[0][]>([]);

  const filter = (value: string) => {
    setValue(value);
    setResult(HOTLES_MOCK_OPTION.filter(item => item.name.includes(value)));
  };
  return (
    <>
      <SearchInput
        ref={inputRef}
        placeholder="نام هتل مورد نظر"
        disabled
        onClick={() => {
          setIsOpen(true);
        }}
        onChange={val => filter(val.target.value)}
      />
      <div
        className={clsx(
          'mt-4 overflow-y-auto rounded-2xl border border-base-natural px-2 py-2 transition-all duration-200',
          result.length ? 'h-[150px] scale-100' : 'hidden'
        )}
      >
        {result.map(item => (
          <option value={item.value} key={item.value}>
            {item.name}
          </option>
        ))}
      </div>
    </>
  );
};

export default SearchCombo;
