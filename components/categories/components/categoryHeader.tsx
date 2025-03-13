const CategoryHeader = ({fadeProps, montserrat, category}: any) => {
    return(
        <div 
            style={{ ...fadeProps }} 
            className={`${montserrat.className} category-header`}
        >
            { category.name }
        </div>
    )
}

export default CategoryHeader;