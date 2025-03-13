import fetchFolders from "./fetchFolders";

async function getCategories(setCategories: Function, setCategoriesLoading: Function, setFolders: Function, setImages: Function,
   setCategoriesCurrentIndex: Function, setFoldersLoading: Function
) {
    try {
      const folderId = '1u-VcJ1tGpmNugKPYO5jqpdzNZik_Qe70'; // Your category folder ID
      const res = await fetch(`/api/getFolders?folderId=${folderId}`);
      const data = await res.json();

      setCategories(data.folders
        .sort(
        function(a: any, b: any) {
          if ( a.name === "Studyjne" ) {
            return -1;
          }
          if ( b.name == "Studyjne" ) {
            return 1;
          }
        }
      ).sort(
        function(a: any, b: any) {
          if ( a.name === "Fantasy" ) {
            return -1;
          }
          if ( b.name == "Fantasy" ) {
            return 1;
          }
        }
      )
    
    ); 
    
    if(data.folders){
      
    }
      for (let folder in data.folders) {
        fetchFolders(data.folders[folder].id, setFolders, setImages)
      }
     setFoldersLoading(false)
    // Set folders from the API response
      setCategoriesLoading(false);
      const categoriesIndex: any = {}
      for (let folder in data.folders) {
        categoriesIndex[data.folders[folder].id]=0
        
      }
      setCategoriesCurrentIndex(categoriesIndex)

    } catch (error) {
      console.error("Error fetching folders:", error);
    }
  }

  export default getCategories;