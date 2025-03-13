import fetchImages from "./fetchImages";

async function fetchFolders(categoryId: string, setFolders: Function, setImages: Function) {
    try {
      const res = await fetch(`/api/getFolders?folderId=${categoryId}`);
      const data = await res.json();
  
      if (data.folders && Array.isArray(data.folders)) {
        // Add categoryId to each folder before setting state
        console.log("API response in production:", data);
        setFolders((prevFolders: any) => [
          ...prevFolders,
          ...data.folders
          .sort(
            function(a: any, b: any) {
              if ( a.name < b.name ) {
                return -1;
              }
              if ( a.name > b.name ) {
                return 1;
              }
            }
          )
          .map((folder: any) => ({
            ...folder, 
            parentFolderId: categoryId // Ensure the parent folder ID is included
          }))
        ]);

        // Loop through folders and fetch images from each folder
        const folderPromises = data.folders.map((folder: any) => fetchImages(folder.id, setImages));

        // Wait for all images to be fetched from each folder
        await Promise.all(folderPromises);
      } else {
        console.error("No valid folders found in the response:", data);
      }
  
    } catch (error) {
      console.error("Error fetching folders:", error);
    }
}

export default fetchFolders;
