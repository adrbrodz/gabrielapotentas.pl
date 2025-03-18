import { animated } from '@react-spring/web'
import ThumbnailImage from './thumbnailImage';
import Image from 'next/image';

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
                    <Image
                    className='absolute z-50 right-4 top-4 
                    w-[1.5rem] h-[1.5rem]
                    sm:right-5 md:right-5 lg:right-5 xl:right-5 2xl:right-5
                    sm:top-5 md:top-5 lg:top-5 xl:top-5 2xl:top-5
                    sm:w-[2.5rem] md:w-[2.5rem] lg:w-[2.5rem] xl:w-[2.5rem] 2xl:w-[2.5rem]
                    sm:h-[2.5rem] md:h-[2.5rem] lg:h-[2.5rem] xl:h-[2.5rem] 2xl:h-[2.5rem]
                    '
                        src={"/icons/album.svg"}
                        width={100}
                        height={100}
                        alt="album"
                    />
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