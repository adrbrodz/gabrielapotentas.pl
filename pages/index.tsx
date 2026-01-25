import React, { useEffect, useState } from "react";
import Splash from "@/components/splash/splash";
import Sticky from "@/components/sticky/sticky";
import Popup from "@/components/popup/popup";
import Categories from "@/components/categories/categories";
import fetchCarouselImages from "@/components/functions/fetchCarouselImages";
import getCategories from "@/components/functions/getCategories";
import ContactMain from "@/components/categories/components/contactMain";
import Cennik from "./cennik";

export default function Home() {
  const [carouselImages, setCarouselImages] = useState<any>([]);
  const [carouselLoading, setCarouselLoading] = useState<boolean>(true);
  const [randomCarouselImageIndex,
    setRandomCarouselImageIndex] = useState<any>(null);
  const [splashImageLoaded, setSplashImageLoaded] = useState<boolean>(false);
  const [categories, setCategories] = useState<any>([]);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(true);
  const [images, setImages] = useState<any>([]);
  const [folders, setFolders] = useState<any>([]);
  const [foldersLoading, setFoldersLoading] = useState<boolean>(true);
  const [categoriesCurrentIndex, setCategoriesCurrentIndex] = useState<any>();
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [selectedFolder, setSelectedFolder] = useState<string>("");
  const [fetchFinished, setFetchFinished] = useState<boolean>(false)

  useEffect(() => {
    fetchCarouselImages
    (setCarouselImages, setCarouselLoading, setRandomCarouselImageIndex);
    getCategories
      (setCategories, setCategoriesLoading, setFolders, setImages,
        setCategoriesCurrentIndex, setFoldersLoading)
        setTimeout(()=>setFetchFinished(true), 3000);
  }, []);
  
  return (
    <div className="bg-black">
      <Splash
      categories={categories} categoriesLoading={categoriesLoading} carouselLoading={carouselLoading} splashImageLoaded={splashImageLoaded} carouselImages={carouselImages}
                randomCarouselImageIndex={randomCarouselImageIndex} setSplashImageLoaded={setSplashImageLoaded}
      />
        <Sticky
              categories={categories}
              images={images}
              selectedFolder={selectedFolder}
              showPopup={showPopup}
              setShowPopup={setShowPopup}
              setSelectedFolder={setSelectedFolder}
            />
      <ContactMain showPopup={showPopup}/>
      {
        fetchFinished &&
        <div className="bg-black" id="gallery">

            
            {
              !foldersLoading
              &&
                <Categories
                splashImageLoaded={splashImageLoaded}
                categories={categories}
                folders={folders}
                categoriesCurrentIndex={categoriesCurrentIndex}
                images={images}
                setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                setSplashImageLoaded={setSplashImageLoaded}
                setShowPopup={setShowPopup}
                setSelectedFolder={setSelectedFolder}
              />
            }
            
            </div>
      }
    <Cennik />
    
    </div>
  );
}