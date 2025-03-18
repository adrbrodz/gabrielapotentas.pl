import getThumbnailImageSource from "@/components/functions/getThumbnailImageSource";
import Image from "next/image";
import { useState } from "react";

const ThumbnailImage = ({ category, folders, categoriesCurrentIndex, images,
    setSplashImageLoaded, setShowPopup, setSelectedFolder }: any) => {

    const [loaded, setLoaded] = useState(false);

    const currentFolderId = folders.filter((folder: any) =>
        folder.parentFolderId == category.id).length > 0 &&
        folders.filter((folder: any) =>
            folder.parentFolderId == category.id)
        [categoriesCurrentIndex[category.id]];

    return (
        <div className="relative sm:min-w-[24rem] md:min-w-[24rem] lg:min-w-[24rem] 2xl:min-w-[24rem] 
        xl:min-w-[24rem] w-full h-full flex items-center justify-center bg-gray-300">
            {/* Loading Spinner (Visible Until Image Loads) */}
            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-500 border-t-transparent"></div>
                </div>
            )}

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
                    setShowPopup(true);
                    setSelectedFolder(currentFolderId);
                    const element = document.getElementById(category.id);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth", block: "start" });
                      // Adjust the scroll position to move it a bit higher
          
                    }
                }}
            />
        </div>
    );
}

export default ThumbnailImage;
