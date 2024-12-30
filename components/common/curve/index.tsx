import { SVGProps } from 'react';

export default function Curve({ ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="77"
      height="48"
      {...props}
      viewBox="0 0 77 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M77 0V48H0C10.6061 48 20.5517 43.0357 26.6718 34.6869L42.3398 13.3131C48.4599 4.96428 58.4054 0 69.0116 0H77Z"
        fill="#F1F5F9"
      />
    </svg>
  );
}
