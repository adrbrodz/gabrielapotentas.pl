import getThumbnailImageSource from "@/components/functions/getThumbnailImageSource";
import Image from "next/image"

const ThumbnailImage = ({category, folders, categoriesCurrentIndex, images,
    setSplashImageLoaded, setShowPopup, setSelectedFolder}: any) => {
    const currentFolderId = folders.filter((folder: any) => 
            folder.parentFolderId == category.id).length > 0 &&
        folders.filter((folder: any) => 
            folder.parentFolderId == category.id)
        [categoriesCurrentIndex[category.id]]

    return(
        <Image
            key={category.id}
            width={10000}
            height={10000}
            quality={100}
            priority
            alt="bg-image"
            className="thumbnail-image"
            src={
                getThumbnailImageSource
                (folders, category, categoriesCurrentIndex, images)
            }
            onLoad={() => setSplashImageLoaded(true)}
            onClick={()=>{
                setShowPopup(true); 
                setSelectedFolder(currentFolderId)
            }}
        />
    )
}

export default ThumbnailImage;