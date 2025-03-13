async function fetchCarouselImages(setCarouselImages: Function, setCarouselLoading: Function, setRandomCarouselImageIndex: Function) {
    try {
      const response = await fetch(`/api/getImages?folderId=1AvkbWFLPDep0yeq8rJjXQFtbhT1aU2If`);
      const data = await response.json();

      if (data.files && Array.isArray(data.files)) {
        setCarouselImages(data.files);
        setCarouselLoading(false);
        setRandomCarouselImageIndex(Math.floor(Math.random()*data.files.length))
      } else {
        console.error("No valid files found in the response:", data);
      }
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  }

export default fetchCarouselImages;