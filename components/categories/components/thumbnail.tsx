import { animated } from '@react-spring/web'
import ThumbnailImage from './thumbnailImage';

const Thumbnail = ({ fadeProps, category, folders, categoriesCurrentIndex,
    images, setSplashImageLoaded, setShowPopup, setSelectedFolder }: any) => {
    return(
        <div className="flex m-auto h-[30rem] w-[25rem] px-10">
            {
                //@ts-ignore
                <animated.div 
                    style={{...fadeProps}} 
                    className="thumbnail-div"
                >
                    <ThumbnailImage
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