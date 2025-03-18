import replacePolishSigns from "../functions/replacePolishSigns"

const StickyHeader = ({categories}: any) => {
    return(
        <div>
        <div
        style={{ fontFamily: '"Varcon", sans-serif' }}
        className={`text-white flex p-10 px-10 text-xs sm:text-md md:text-xl scroll-margin-top
            sm:px-14 md:px-14 lg:px-14 xl:px-14 2xl:px-14
            lg:text-2xl xl:text-3xl`}>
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
          className={`flex-grow text-center uppercase font-light 
              ${index == 0 ? 'text-left' : index == categories.length - 1 ?
                'text-right' : ''}`} key={index}>
              <span className="cursor-pointer">
                {replacePolishSigns(category)}
              </span>
            </div>
          )
        }
      </div>
  
     
      </div>
    )
}

export default StickyHeader