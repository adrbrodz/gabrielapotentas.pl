    const getDescritpion = (images: any, selectedFolder: any) => {
      return images
      .filter((image: any)=>image.folderId == selectedFolder.id)
      .filter((image: any)=> 
        image.mimeType=="application/vnd.google-apps.document").length > 0 ?
      images
      .filter((image: any)=>image.folderId == selectedFolder.id)
      .filter((image: any)=> 
        image.mimeType=="application/vnd.google-apps.document")[0].name : ""
    }
    
    export default getDescritpion;