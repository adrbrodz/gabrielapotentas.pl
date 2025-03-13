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
                className="absolute left-14 rotate-180 cursor-pointer 
                transition-transform duration-300 hover:scale-120 mt-[-2.5rem]"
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