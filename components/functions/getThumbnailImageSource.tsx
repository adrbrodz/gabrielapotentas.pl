import getThumbnailImage from "./getThumbnailImage";

const getThumbnailImageSource = (folders: any, category: any,
    categoriesCurrentIndex: any, images: any
) => {
    return `https://lh3.googleusercontent.com/d/${getThumbnailImage(
        folders.filter((folder: any) => 
            folder.parentFolderId == category.id).length > 0 &&
        folders.filter((folder: any) => 
            folder.parentFolderId == category.id)
        [categoriesCurrentIndex[category.id] 
        && categoriesCurrentIndex[category.id]].id,
        images
        )}`
}

export default getThumbnailImageSource;