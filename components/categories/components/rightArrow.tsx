import { easings } from '@react-spring/web'
import Image from "next/image";
import getCategoryCurrentIndex from "@/components/functions/getCategoryCurrentIndex";
import updateCategoryIndex from "@/components/functions/updateCategoryIndex";

const RightArrow = ({category, folders, categoriesCurrentIndex, fadeApi, 
    setCategoriesCurrentIndex}: any) => {
    return(
        getCategoryCurrentIndex(category, categoriesCurrentIndex) 
        < folders.filter((folder: any)=>
          folder.parentFolderId == category.id).length -1
        &&
        <Image
          src="/icons/right-arrow.svg"
          height={30}
          width={30}
          className="absolute right-9 mt-[-2.1rem] cursor-pointer scale-75
                sm:scale-100 md:scale-100 lg:scale-100 xl:scale-100 2xl:scale-100
                sm:right-14 md:right-14 lg:right-14 xl:right-14 2xl:right-14
                sm:mt-[-2.5rem] md:mt-[-2.5rem] lg:mt-[-2.5rem] xl:mt-[-2.5rem] 2xl:mt-[-2.5rem]
                transition-transform duration-300 hover:scale-120"
          alt="right-arrow"
          onClick={()=>
            {
              fadeApi.start({ opacity: 0, 
                config: { duration: 200, easing: easings.easeOutQuad }, 
                onRest: () => { 
                updateCategoryIndex(category, 1, 
                  setCategoriesCurrentIndex, categoriesCurrentIndex);
                fadeApi.start({ opacity: 1 });
              }});
            }
            }
        />
    )
}

export default RightArrow;