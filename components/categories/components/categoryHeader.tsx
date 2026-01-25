const CategoryHeader = ({fadeProps, montserrat, category}: any) => {
    return(
        <div 
            style={{ ...fadeProps }} 
            className={`${montserrat.className} right-9 category-header`}
        >
            { category.name }
        </div>
    )
}

export default CategoryHeader;