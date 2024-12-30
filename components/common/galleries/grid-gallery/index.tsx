'use client';
import BetterImage from '@/components/common/fallback-image';
import { Button, buttonVariants } from '@/lib/shad/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from '@/lib/shad/dialog';
import { GallerySlider } from '@/lib/swiper/gallery-slider';
import { cn } from '@/lib/utils';
import { IC_CloseRound, IC_Copy } from 'ivan-icons';

export interface GridGallery {
  images: {
    src: string;
    blur: string;
    thumbnail: string;
    alt: string;
  }[];
}

const Index = (props: GridGallery) => {
  if (!props?.images) {
    console.debug('The grid gallery must be have images list as array');
    return null;
  }
  return (
    <>
      <Dialog>
        <DialogTrigger className="!outline-none" asChild>
          <div className="mb-7 mt-5 grid h-[422px] w-full cursor-pointer grid-cols-4 gap-4 md:grid-cols-5 md:grid-rows-2 lg:mb-10 lg:mt-20 ">
            {props?.images?.map((image, index) => {
              if (index > 4) return null;
              return (
                <div
                  key={index}
                  className={cn('relative overflow-hidden rounded-[15px]', {
                    'col-span-4 md:col-span-3 md:row-span-2 ': index === 0,
                  })}
                >
                  <BetterImage
                    className={cn('h-full w-full object-cover ', {
                      'blur-lg': index === 4,
                    })}
                    width={700}
                    height={400}
                    placeholder="blur"
                    src={image?.src}
                    blurDataURL={image?.blur}
                    alt={image?.alt}
                  />

                  {index === 4 && (
                    <Button
                      variant="secondary"
                      className="absolute inset-0 m-auto max-h-max max-w-max"
                    >
                      سایر تصاویر <IC_Copy />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </DialogTrigger>
        <DialogContent
          className="h-full md:h-auto md:max-w-[800px]"
          hasCloseButton={false}
        >
          <DialogHeader>
            <DialogClose
              className={buttonVariants({
                variant: 'outline',
                size: 'icon',
                className: 'ms-auto',
              })}
            >
              <IC_CloseRound />
            </DialogClose>
          </DialogHeader>

          <GallerySlider images={props?.images} />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Index;
