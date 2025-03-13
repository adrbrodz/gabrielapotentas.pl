import Category from "./components/category";

const Categories = ({categories, folders, categoriesCurrentIndex, images,
    setCategoriesCurrentIndex, setSplashImageLoaded, setShowPopup,
    setSelectedFolder}: any) => {
  
    return(
        <div className="categories">
            {
                categories
                    .map((category: any, index: number)=>
                    <Category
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