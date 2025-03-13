import Image from "next/image";
import getCarouselImageClass from "../functions/getCarouselImageClass";
import getCarouselImageSource from "../functions/getCarouselImageSource";

const CarouselImage = ({carouselLoading, splashImageLoaded, carouselImages, randomCarouselImageIndex, setSplashImageLoaded}: any) => {

    return(
        !carouselLoading && (
            <Image
              width={10000}
              height={10000}
              quality={100}
              priority
              alt="bg-image"
              className={getCarouselImageClass(splashImageLoaded)}
              src={getCarouselImageSource(carouselImages, randomCarouselImageIndex)}
              onLoad={() => setSplashImageLoaded(true)}
            />
          )
    )
}
export default CarouselImage;