import getCategoryStyle from "@/components/functions/getCategoryStyle";

const CategoryBackground = ({index}: any) => {
    return(
        <div 
            style={getCategoryStyle(index)} 
            className="absolute blur-[1px] opacity-85 drop-shadow-lg
            h-full w-full">
        </div>
    )
}

export default CategoryBackground;