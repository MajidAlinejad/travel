import { DetailedHTMLProps, VideoHTMLAttributes } from 'react';

export function Video({
  src,
  ...props
}: DetailedHTMLProps<VideoHTMLAttributes<HTMLVideoElement>, HTMLVideoElement>) {
  return (
    <video {...props} preload="auto">
      <source src={src} type="video/mp4" />
      {/* <track src={src} kind="subtitles" srcLang="en" label="English" /> */}
      Your browser does not support the video tag.
    </video>
  );
}
