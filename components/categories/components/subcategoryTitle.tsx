import getSubcategoryString from '@/components/functions/getSubcategoryString'
import { animated } from '@react-spring/web'

const SubcategoryTitle = ({fadeProps, folders, category, 
    categoriesCurrentIndex}: any) => {

    return(
        //@ts-ignore
        <animated.div 
            style={{ ...fadeProps }}
        > 
            {
                getSubcategoryString
                (folders, category, categoriesCurrentIndex)
            }
        </animated.div>
    )
}

export default SubcategoryTitle;