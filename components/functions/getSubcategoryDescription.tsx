const getSubcategoryDescription = (folders: any, category: any, images: any, 
    categoriesCurrentIndex: any) => {
    return folders.filter((folder: any)=>
        folder.parentFolderId == category.id).length > 0 &&
        images.filter((image: any)=>image.mimeType == 
        "application/vnd.google-apps.document" && image.folderId == 
        folders.filter((folder: any)=>
          folder.parentFolderId == category.id)
        [0+categoriesCurrentIndex[category.id] 
        && categoriesCurrentIndex[category.id]].id
      ).length > 0 &&
      images.filter((image: any)=>image.mimeType == 
      "application/vnd.google-apps.document" && image.folderId == 
        folders.filter((folder: any)=>
          folder.parentFolderId == category.id)
        [0+categoriesCurrentIndex[category.id] 
        && categoriesCurrentIndex[category.id]].id
      )[0].name
}

export default getSubcategoryDescription;