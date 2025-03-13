import LeftArrow from "./leftArrow";
import RightArrow from "./rightArrow";
import SubcategoryTitle from "./subcategoryTitle";

const Subcategory = ({montserrat, fadeProps, folders, category,
    categoriesCurrentIndex, fadeApi, setCategoriesCurrentIndex
}: any) => {

    return(
        <div className={`${montserrat.className} subcategory`}>
            <SubcategoryTitle
                fadeProps={fadeProps}
                folders={folders}
                category={category}
                categoriesCurrentIndex={categoriesCurrentIndex}
            />
            <LeftArrow 
                category={category}
                categoriesCurrentIndex={categoriesCurrentIndex}
                fadeApi={fadeApi}
                setCategoriesCurrentIndex={setCategoriesCurrentIndex}
            />
            <RightArrow 
                category={category}
                folders={folders}
                categoriesCurrentIndex={categoriesCurrentIndex}
                fadeApi={fadeApi} 
                setCategoriesCurrentIndex={setCategoriesCurrentIndex}
            />
        </div>
    )
}

export default Subcategory;