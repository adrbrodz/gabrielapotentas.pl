const BottomLinks = ({categoriesLoading}: any) => {
    return(
        <div className={`flex-row absolute right-0 mt-10 text-right pr-10 pb-10
            sm:pr-14 md:pr-14 lg:pr-14 xl:pr-14 2xl:pr-14
            sm:pb-14 md:pb-14 lg:pb-14 xl:pb-14 2xl:pb-14 text-sm
          text-white space-y-1
          sm:space-y-4 md:space-y-4 lg:space-y-4 xl:space-y-4 2xl:space-y-4
            opacity-0 transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}>
<div
onClick={() => {
  document.getElementById("kontakt-main")?.scrollIntoView({ behavior: "smooth" });
}}
  style={{ fontFamily: '"Varcon", sans-serif' }}
  className="text-md sm:text-xl md:text-lg lg:text-3xl xl:text-4xl space-y-2.5 transition-all duration-300 
  hover:text-xl sm:hover:text-2xl md:hover:text-3xl lg:hover:text-4xl xl:hover:text-5xl">
<p className={`text-xs sm:text-md md:text-2xl lg:text-3xl xl:text-4xl text-right
        opacity-0 transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}>O mnie</p>

</div>
<div
onClick={() => {
  document.getElementById("kontakt-main")?.scrollIntoView({ behavior: "smooth" });
}}
  style={{ fontFamily: '"Varcon", sans-serif' }}
  className="text-md sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl space-y-2.5 transition-all duration-500 
  hover:text-xl sm:hover:text-2xl md:hover:text-3xl lg:hover:text-4xl xl:hover:text-5xl">
<p className={`text-xs sm:text-md md:text-2xl lg:text-3xl xl:text-4xl flex w-full text-right
        opacity-0 transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}

>Kontakt</p>

</div>

</div>
    )
}

export default BottomLinks;