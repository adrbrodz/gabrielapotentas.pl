const getSubcategoryString = (folders: any, category: any,
    categoriesCurrentIndex: any
) => {
    return folders.filter((folder: any)=>
        folder.parentFolderId == category.id).length > 0 ?
        folders.filter((folder: any)=>
        folder.parentFolderId == category.id)
        [0+categoriesCurrentIndex[category.id] && 
        categoriesCurrentIndex[category.id]]
        .name.slice(0, 2).includes(".") ?
        folders.filter((folder: any)=>
        folder.parentFolderId == category.id)
        [0+categoriesCurrentIndex[category.id] && 
        categoriesCurrentIndex[category.id]]
        .name.slice(2, ).trim() : 
        folders.filter((folder: any)=>
        folder.parentFolderId == category.id)
        [0+categoriesCurrentIndex[category.id] && 
        categoriesCurrentIndex[category.id]].name : ""
    
}

export default getSubcategoryString;