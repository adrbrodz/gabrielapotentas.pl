const getPopupImages = (images: any, selectedFolder: any) => {
    return images.filter((image: any)=>image.folderId == 
    selectedFolder.id)
  }

  export default getPopupImages;