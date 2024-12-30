import { PropsWithChildren } from 'react';

export default function SuccessBadge({ children }: PropsWithChildren) {
  return (
    <small className="ms-2 inline rounded-md border border-emerald-500/80 bg-emerald-300/50 px-2 py-0.5 align-middle text-[10px] font-normal text-emerald-800">
      {children}
    </small>
  );
}

export function GrayBadge({ children }: PropsWithChildren) {
  return (
    <small className="ms-2 inline rounded-md border border-gray-500/80 bg-gray-300/50 px-2 py-0.5 align-middle text-[10px] font-normal text-gray-800">
      {children}
    </small>
  );
}

export function PurpleBadge({ children }: PropsWithChildren) {
  return (
    <small className="ms-2 inline rounded-md border border-purple-500/80 bg-purple-300/50 px-2 py-0.5 align-middle text-[10px] font-normal text-purple-800">
      {children}
    </small>
  );
}
