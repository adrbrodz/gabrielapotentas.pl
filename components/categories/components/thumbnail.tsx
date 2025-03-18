import { animated } from '@react-spring/web'
import ThumbnailImage from './thumbnailImage';

const Thumbnail = ({ fadeProps, category, folders, categoriesCurrentIndex,
    images, setSplashImageLoaded, setShowPopup, setSelectedFolder, splashImageLoaded}: any) => {
    return(
     
        <div className="flex h-[26rem]  m-auto 
        sm:h-[40rem] md:h-[40rem] lg:h-[40rem] 2xl:h-[40rem] xl:h-[40rem] 
        sm:w-[30rem] md:w-[30rem] lg:w-[30rem] 2xl:w-[30rem] xl:w-[30rem] 
        
        px-10">
            {
                //@ts-ignore
                <animated.div 
                    style={{...fadeProps}} 
                    className="thumbnail-div"
                >
                    <ThumbnailImage
                    splashImageLoaded={splashImageLoaded}
                        category={category}
                        folders={folders} 
                        categoriesCurrentIndex={categoriesCurrentIndex}
                        images={images}
                        setSplashImageLoaded={setSplashImageLoaded}
                        setShowPopup={setShowPopup}
                        setSelectedFolder={setSelectedFolder}
                    />
                </animated.div>
            }
        </div>
    )
}

export default Thumbnail;