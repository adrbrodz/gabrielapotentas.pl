import { animated } from '@react-spring/web'
import ThumbnailImage from './thumbnailImage';
import Image from 'next/image';
import Subcategory from './subcategory';
import { Montserrat } from 'next/font/google';


const Thumbnail = ({ fadeProps, fadeApi, setCategoriesCurrentIndex, category, folders, categoriesCurrentIndex,
    images, setSplashImageLoaded, setShowPopup, setSelectedFolder, splashImageLoaded}: any) => {
    return(
     
        <div className="flex 
        ">
            {
                //@ts-ignore
                <div 
                    className="flex-row relative"
                >
                    
                    <ThumbnailImage
                    splashImageLoaded={splashImageLoaded}
                    fadeApi={fadeApi}
                    fadeProps={fadeProps}
                        setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                        category={category}
                        folders={folders} 
                        categoriesCurrentIndex={categoriesCurrentIndex}
                        images={images}
                        setSplashImageLoaded={setSplashImageLoaded}
                        setShowPopup={setShowPopup}
                        setSelectedFolder={setSelectedFolder}
                    />
                    
                </div>
            }
        </div>
    )
}

export default Thumbnail;