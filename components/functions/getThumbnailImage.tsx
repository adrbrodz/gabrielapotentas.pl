const getThumbnailImage = (folderId: any, images: any) => {
    return images.filter((image: any)=>image.mimeType == "image/jpeg" && image.folderId == folderId)[0]?.id
  }

  export default getThumbnailImage;