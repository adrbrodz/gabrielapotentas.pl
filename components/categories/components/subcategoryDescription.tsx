import getSubcategoryDescription 
from '@/components/functions/getSubcategoryDescription';
import { animated } from '@react-spring/web'

const SubcategoryDescription = ({montserrat, folders, category, images,
    categoriesCurrentIndex, fadeProps}: any) => {

    return(
        <div className={`${montserrat.className} subcategory-description`}>
            {
                //@ts-ignore
                <animated.div style={{ ...fadeProps }}>
                    {
                        getSubcategoryDescription
                        (folders, category, images,categoriesCurrentIndex)
                    }
                </animated.div>
              }
        </div>
    )
}

export default SubcategoryDescription;