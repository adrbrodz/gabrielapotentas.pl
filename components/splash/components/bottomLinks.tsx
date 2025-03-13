const BottomLinks = ({categoriesLoading}: any) => {
    return(
        <div className={`flex-row absolute bottom-0 right-0 text-right pr-14 pb-14 text-white space-y-4
            opacity-0 transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}>
<div
onClick={() => {
  document.getElementById("kontakt-main")?.scrollIntoView({ behavior: "smooth" });
}}
  style={{ fontFamily: '"Varcon", sans-serif' }}
  className="text-md sm:text-xl md:text-lg lg:text-3xl xl:text-4xl space-y-2.5 transition-all duration-300 
  hover:text-xl sm:hover:text-2xl md:hover:text-3xl lg:hover:text-4xl xl:hover:text-5xl">
  <p className="cursor-pointer drop-shadow-xl ">O mnie</p>

</div>
<div
onClick={() => {
  document.getElementById("kontakt-main")?.scrollIntoView({ behavior: "smooth" });
}}
  style={{ fontFamily: '"Varcon", sans-serif' }}
  className="text-md sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl space-y-2.5 transition-all duration-500 
  hover:text-xl sm:hover:text-2xl md:hover:text-3xl lg:hover:text-4xl xl:hover:text-5xl">
<p className="cursor-pointer drop-shadow-xl">Kontakt</p>

</div>

</div>
    )
}

export default BottomLinks;