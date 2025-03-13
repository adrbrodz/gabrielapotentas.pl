import getRandomCarouselImage from "./getRandomCarouselImage";

const getCarouselImageSource = (carouselImages: any, randomCarouselImageIndex: number) => {
    return `https://lh3.googleusercontent.com/d/${getRandomCarouselImage(carouselImages, randomCarouselImageIndex)}`
  }

  export default getCarouselImageSource;