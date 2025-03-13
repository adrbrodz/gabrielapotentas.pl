async function fetchImages(folderId: string, setImages: Function) {
    try {
      const response = await fetch(`/api/getImages?folderId=${folderId}`);
      const data = await response.json();
  
      if (data.files && Array.isArray(data.files)) {
        setImages((prevImages: any) => [
          ...prevImages,
          ...data.files.map((image: any) => ({
            ...image, 
            folderId: folderId  // Ensure folderId is added to the image
          }))
        ]);
      } else {
        console.error("No valid files found in the response:", data);
      }
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  }

  export default fetchImages;