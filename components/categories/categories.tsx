import Category from "./components/category";

const Categories = ({categories, folders, categoriesCurrentIndex, images,
    setCategoriesCurrentIndex, setSplashImageLoaded, setShowPopup,
    setSelectedFolder, splashImageLoaded}: any) => {

    return(
        <div className="categories py-5 sm:py-10 md:py-10 lg:py-10 xl:py-10 2xl:py-10">
            {
                categories
                    .map((category: any, index: number)=>
                    <Category
                    splashImageLoaded={splashImageLoaded}
                        key={index}
                        index={index}
                        category={category} 
                        folders={folders}
                        categoriesCurrentIndex={categoriesCurrentIndex}
                        images={images}
                        setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                        setSplashImageLoaded={setSplashImageLoaded}
                        setShowPopup={setShowPopup}
                        setSelectedFolder={setSelectedFolder}
                    />
                )
            }
     </div>
    )
}

export default Categories;