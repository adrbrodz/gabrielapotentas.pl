import CarouselImage from "../carousel/carouselImage"
import BottomLinks from "./components/bottomLinks"
import CategoryLinks from "./components/categoryLinks"
import Logo from "./components/logo"

const Splash = ({categories, categoriesLoading, carouselLoading, splashImageLoaded, carouselImages,
                randomCarouselImageIndex, setSplashImageLoaded}: any) => {
    return(
        <div className="h-screen w-screen">
<div className="splash">
            {/* <CategoryLinks 
            categories={categories} 
            categoriesLoading={categoriesLoading}
            /> */}
            <CarouselImage 
            carouselLoading={carouselLoading}
            splashImageLoaded={splashImageLoaded}
            carouselImages={carouselImages}
            randomCarouselImageIndex={randomCarouselImageIndex}
            setSplashImageLoaded={setSplashImageLoaded}
            />
            <Logo 
            categoriesLoading={carouselLoading}
            />
           
      </div>
        </div>
        
    )
}

export default Splash;