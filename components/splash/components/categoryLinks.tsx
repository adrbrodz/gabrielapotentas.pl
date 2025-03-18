import replacePolishSigns from "../../functions/replacePolishSigns"

const CategoryLinks = ({categories, categoriesLoading}: any) => {
    return(
        <div 
        style={{ fontFamily: '"Varcon", sans-serif' }}
        className={`text-white absolute p-10 
          sm:p-14 md:p-14 lg:p-14 xl:p-14 2xl:p-14 
          z-1
        text-xs sm:text-md md:text-2xl lg:text-3xl xl:text-4xl flex w-full
        opacity-0 transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}>
        {
          categories.map((category: any, index: number) =>
          <div 
          onClick={() => {
            const element = document.getElementById(category.id);
            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "start" });
              // Adjust the scroll position to move it a bit higher
              
              setTimeout(() => {
                window.scrollBy(0, -90);  // Adjust this
              }, 100); // Delay to allow images to load
  
            }
          }}
          className={`flex-grow text-center uppercase font-light ${index == 0 ? 'text-left' : index == categories.length-1 ? 'text-right' : ''}`} key={index}>
            <span className="
              cursor-pointer drop-shadow-xl transition-all duration-500 
              hover:text-xl sm:hover:text-2xl md:hover:text-3xl lg:hover:text-4xl xl:hover:text-5xl
            ">
              {replacePolishSigns(category)}
            </span>
          </div>
          )
        }
      </div>
    )
}

export default CategoryLinks;
