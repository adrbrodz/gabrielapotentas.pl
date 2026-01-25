const getCarouselImageClass = (splashImageLoaded: boolean) => {
    return `object-cover opacity-0 transition-opacity duration-2000 ease-in-out ${splashImageLoaded ? "opacity-80" : ""}`
  }

  export default getCarouselImageClass;