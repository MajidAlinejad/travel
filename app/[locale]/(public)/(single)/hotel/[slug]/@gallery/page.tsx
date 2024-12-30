import { HOTELS_MOCK } from '@/components/__mocks__/hotels';
import GridGallery from '@/components/common/galleries/grid-gallery';

export default function Gallery() {
  const HOTEL = HOTELS_MOCK[0];

  return (
    <div className="px-4">
      <GridGallery images={HOTEL?.gallery} />
    </div>
  );
}
