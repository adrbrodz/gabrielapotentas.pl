import getThumbnailImageSource from "@/components/functions/getThumbnailImageSource";
import Image from "next/image";
import { useState } from "react";
import Subcategory from './subcategory';
import { Poppins } from 'next/font/google';
const montserrat = Poppins({ weight: ['200','400'], subsets: ['latin'] })
import LeftArrow from "./leftArrow";
import RightArrow from "./rightArrow";
import CategoryHeader from "./categoryHeader";


const ThumbnailImage = ({ fadeProps, fadeApi, setCategoriesCurrentIndex, category, folders, categoriesCurrentIndex, images,
    setSplashImageLoaded, setShowPopup, setSelectedFolder }: any) => {

    const [loaded, setLoaded] = useState(false);

    const currentFolderId = folders.filter((folder: any) =>
        folder.parentFolderId == category.id).length > 0 &&
        folders.filter((folder: any) =>
            folder.parentFolderId == category.id)
        [categoriesCurrentIndex[category.id]];
    
    return (
        <div className="   flex ">
            {/* Loading Spinner (Visible Until Image Loads) */}
            {!loaded && (
                <div className=" inset-0 flex items-center justify-center bg-gray-300">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-500 border-t-transparent"></div>
                </div>
            )}
<CategoryHeader
                    fadeProps={fadeProps}
                    montserrat={montserrat}
                    category={category}
                />
            {/* Image (Fades in when loaded) */}

            <Image
                key={category.id}
                width={10000}
                height={10000}
                quality={100}
                priority
                alt="bg-image"
                className={`thumbnail-image w-full h-full object-cover transition-opacity duration-500 ${
                    loaded ? "opacity-100" : "opacity-0"
                }`}
                src={getThumbnailImageSource(folders, category, categoriesCurrentIndex, images)}
                onLoad={() => {
                    setSplashImageLoaded(true);
                    setLoaded(true);
                }}
                onClick={() => {
                    const element = document.getElementById(category.id);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth", block: "start" });
                      // Adjust the scroll position to move it a bit higher
          
                    }
                    setShowPopup(true);
                    setSelectedFolder(currentFolderId);
                    
                }}
            />
            <div className="cursor-pointer">
             <LeftArrow 
                category={category}
                categoriesCurrentIndex={categoriesCurrentIndex}
                fadeApi={fadeApi}
                setCategoriesCurrentIndex={setCategoriesCurrentIndex}
            />
            </div>
            <div className="cursor-pointer">
<RightArrow 
                category={category}
                folders={folders}
                categoriesCurrentIndex={categoriesCurrentIndex}
                fadeApi={fadeApi} 
                setCategoriesCurrentIndex={setCategoriesCurrentIndex}
            />

            </div>
            
             <Subcategory
                    montserrat={montserrat}
                    fadeProps={fadeProps}
                    folders={folders}
                    category={category}
                    categoriesCurrentIndex={categoriesCurrentIndex}
                    fadeApi={fadeApi}
                    setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                    setShowPopup={setShowPopup}
                />
                
        </div>
    );
}

export default ThumbnailImage;
