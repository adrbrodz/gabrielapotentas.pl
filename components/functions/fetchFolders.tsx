import fetchImages from "./fetchImages";

async function fetchFolders(categoryId: string, setFolders: Function, setImages: Function) {
    try {
        const res = await fetch(`/api/getFolders?folderId=${categoryId}`);
        const data = await res.json();

        if (data.folders && Array.isArray(data.folders)) {
            setFolders((prevFolders: any) => {
                // Create a Set of existing folder IDs to avoid duplicates
                const existingFolderIds = new Set(prevFolders.map((folder: any) => folder.id));

                // Filter out folders that already exist
                const uniqueFolders = data.folders
                    .filter((folder: any) => !existingFolderIds.has(folder.id))
                    .sort((a: any, b: any) => a.name.localeCompare(b.name))
                    .map((folder: any) => ({
                        ...folder,
                        parentFolderId: categoryId, // Ensure the parent folder ID is included
                    }));

                return [...prevFolders, ...uniqueFolders];
            });

            // Loop through unique folders and fetch images from each folder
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
