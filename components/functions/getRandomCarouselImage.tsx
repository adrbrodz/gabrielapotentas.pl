const getRandomCarouselImage = (carouselImages: any, randomCarouselImageIndex: number) => {
    return carouselImages.map((image: any) => image.id)[randomCarouselImageIndex]
  }

export default getRandomCarouselImage;