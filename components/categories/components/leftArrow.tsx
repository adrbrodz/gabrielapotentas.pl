import { easings } from '@react-spring/web'
import Image from "next/image";
import getCategoryCurrentIndex from "@/components/functions/getCategoryCurrentIndex";
import updateCategoryIndex from "@/components/functions/updateCategoryIndex";

const LeftArrow = ({category, categoriesCurrentIndex, fadeApi, 
    setCategoriesCurrentIndex}: any) => {
    return(
        getCategoryCurrentIndex(category, categoriesCurrentIndex) != 0
              && 
                <Image
                src="/icons/right-arrow.svg"
                height={30}
                width={30}
                className="absolute left-9 mt-[-2.1rem] cursor-pointer scale-75
                sm:scale-100 md:scale-100 lg:scale-100 xl:scale-100 2xl:scale-100
                sm:left-14 md:left-14 lg:left-14 xl:left-14 2xl:left-14 rotate-180
                sm:mt-[-2.5rem] md:mt-[-2.5rem] lg:mt-[-2.5rem] xl:mt-[-2.5rem] 2xl:mt-[-2.5rem]
                transition-transform duration-300 hover:scale-120"
                alt="right-arrow"
                onClick={()=>
                  {
                    fadeApi.start({ opacity: 0, 
                      config: { duration: 200, easing: easings.easeOutQuad }, 
                      onRest: () => { 
                      updateCategoryIndex(category, -1, 
                        setCategoriesCurrentIndex, categoriesCurrentIndex);
                      fadeApi.start({ opacity: 1 });
                    }});
                  }
                  }
              />
    )
}

export default LeftArrow;