import { animated } from '@react-spring/web'
import ThumbnailImage from './thumbnailImage';

const Thumbnail = ({ fadeProps, category, folders, categoriesCurrentIndex,
    images, setSplashImageLoaded, setShowPopup, setSelectedFolder, splashImageLoaded}: any) => {
    return(
     
        <div className="flex m-auto h-[40rem] w-[30rem] px-10">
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