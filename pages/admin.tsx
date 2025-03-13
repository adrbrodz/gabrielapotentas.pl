import { useEffect, useState } from "react";
import Image from "next/image";

const Admin = () => {
    const [images, setImages] = useState<any>([]);
    const [newImages, setNewImages] = useState<any>([]);
    const [folders, setFolders] = useState<any>([]);
    const [loading, setLoading] = useState<any>(true);
    const [loadingFolders, setLoadingFolders] = useState<any>(true);
    const [imageUrls, setImageUrls] = useState<any>();
    const [categories, setCategories] = useState<any>(
        [
            {
                "nazwa": "Studyjne",
                "podkategorie": [
                    {
                        "nazwa": "Nat",
                        "opis": "Lorem ipsum"
                    },
                ],
                "kolor": "#FFFFFF"
            },
        ]
    )
  
  
    useEffect(() => {
        async function fetchImages(folderId: string) {
          try {
            const response = await fetch(`/api/getImages?folderId=${folderId}`);
            const data = await response.json();
      
            // Check if the data has a "files" key and if it's an array
            if (data.files && Array.isArray(data.files)) {
              setImages((prevImages: any) => [...prevImages, ...data.files]);  // Append images to the existing list
            } else {
              console.error("No valid files found in the response:", data);
            }
          } catch (error) {
            console.error("Error fetching images:", error);
          }
        }
      
        async function fetchFolders() {
          try {
            const categoryId = '19oNcS8PN1-EGZ1soWJqlR9G235G-TrjW'; // Your category folder ID
            const res = await fetch(`/api/getFolders?folderId=${categoryId}`);
            const data = await res.json();
      
            setFolders(data.folders); // Set folders from the API response
      
            // Loop through folders and fetch images from each folder
            const folderPromises = data.folders.map((folder: any) => fetchImages(folder.id));
      
            // Wait for all images to be fetched from each folder
            await Promise.all(folderPromises);
      
            setLoading(false); // Once images are fetched, set loading to false
          } catch (error) {
            console.error("Error fetching folders:", error);
          }
        }
      
        fetchFolders();
      }, []);

    return(
        <div className="p-20">
            <div>
                <div className="flex">
                    {
                        categories.map((category: any)=>
                            <div className="border rounded p-5 w-full min-w-max">
                                <div className="flex mb-5">
                                    {category.nazwa}
                                    <button className="border ml-auto w-5 h-5 rounded"></button>
                                </div>
                                <div className="flex-row space-y-5">
                                    {folders.map((folder: any )=>
                                        <div className="flex-row">
                                            {folder.name}
                                            <div className="flex space-x-2.5">
                                                {images
                                                .filter((image: any)=>image.folderId == folder.id)
                                                .map((image: any) =>
                                                
                                                    <Image 
                                                    width={100} 
                                                    height={100} 
                                                    alt={image.name}
                                                    className="rounded-xl shadow-md"
                                                    src={`https://lh3.googleusercontent.com/d/${image.id}`}
                                                    />
                                                )      
                                                }
                                                </div>
                                            </div>
                                        )}
                                </div>
                               
                            </div>
                    )
                    }
                </div>
            </div>
        </div>
        
    )
}

export default Admin;