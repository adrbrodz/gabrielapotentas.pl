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
        <div className="flex " id={category.id}>
            <div className="category-content">
               
               
                <Thumbnail
                splashImageLoaded={splashImageLoaded}
                fadeApi={fadeApi}
                    setCategoriesCurrentIndex={setCategoriesCurrentIndex}
                    fadeProps={fadeProps} 
                    category={category} 
                    folders={folders} 
                    categoriesCurrentIndex={categoriesCurrentIndex}
                    images={images} 
                    setSplashImageLoaded={setSplashImageLoaded}
                    setShowPopup={setShowPopup}
                    setSelectedFolder={setSelectedFolder}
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