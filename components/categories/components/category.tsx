import { useSpring } from '@react-spring/web'
import { Montserrat } from 'next/font/google';
import CategoryBackground from './categoryBackground';
import CategoryHeader from './categoryHeader';
import Thumbnail from './thumbnail';
import Subcategory from './subcategory';

const montserrat = Montserrat({ subsets: ['latin'] })

const Category = ({ index, category, folders, categoriesCurrentIndex,
    images, setCategoriesCurrentIndex, setSplashImageLoaded, setShowPopup,
    setSelectedFolder, splashImageLoaded}: any) => {

    const [fadeProps, fadeApi] = useSpring<any>(() => (
        { opacity: 1, config: { tension: 200, friction: 20 } } ));
    
    return(
        <div className="flex px-10 py-5 sm:py-10 md:py-10 lg:py-10 xl:py-10 2xl:py-10" id={category.id}>
            <div className="category-content">
                <CategoryBackground index={index} />
                <CategoryHeader
                    fadeProps={fadeProps}
                    montserrat={montserrat}
                    category={category}
                />
                <Thumbnail
                splashImageLoaded={splashImageLoaded}
                    fadeProps={fadeProps} 
                    category={category} 
                    folders={folders} 
                    categoriesCurrentIndex={categoriesCurrentIndex}
                    images={images} 
                    setSplashImageLoaded={setSplashImageLoaded}
                    setShowPopup={setShowPopup}
                    setSelectedFolder={setSelectedFolder}
                />
                <Subcategory
                    montserrat={montserrat}
                    fadeProps={fadeProps}
                    folders={folders}
                    category={category}
                    categoriesCurrentIndex={categoriesCurrentIndex}
                    fadeApi={fadeApi}
                    setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                    setShowPopup={setShowPopup}
                />
                {
                    //<SubcategoryDescription
                    //montserrat={montserrat}
                    //folders={folders}
                    //category={category}
                    //images={images}
                    //categoriesCurrentIndex={categoriesCurrentIndex}
                    //fadeProps={fadeProps}
               // />
                }
                
            </div>
        </div>
    )
}

export default Category;