
import SubcategoryTitle from "./subcategoryTitle";

const Subcategory = ({montserrat, fadeProps, folders, category,
    categoriesCurrentIndex, fadeApi, setCategoriesCurrentIndex
}: any) => {

    return(
        <div className={`${montserrat.className} absolute flex space-x-4 bottom-9 right-9 subcategory`}>
            <SubcategoryTitle
                fadeProps={fadeProps}
                folders={folders}
                category={category}
                categoriesCurrentIndex={categoriesCurrentIndex}
            />
           
        </div>
    )
}

export default Subcategory;