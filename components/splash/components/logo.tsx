import BottomLinks from "./bottomLinks";

const Logo = ({categoriesLoading}: any) => {
    return(
        <div>
        <div 

        style={{ fontFamily: '"Varcon", sans-serif' }}
        className={`text-white absolute right-0 text-right pr-10  mt-20
                    sm:pr-14 md:pr-14 lg:pr-14 xl:pr-14 2xl:pr-14
                    sm:mt-36 md:mt-36 lg:mt-36 xl:mt-36 2xl:mt-36 
                    text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl cursor-pointer 
                    opacity-0 drop-shadow-xl transition-opacity duration-2500 delay-1000 ease-in-out ${!categoriesLoading ? "opacity-100" : ""}`}>
            <span         onClick={() => window.location.reload()} className="transition-all duration-500 
  hover:text-5xl sm:hover:text-6xl md:hover:text-7xl lg:hover:text-8xl xl:hover:text-9xl">GABRIELA <span         onClick={() => window.location.reload()} className="text-yellow-400"><br/>POTENTAS</span></span>
         <BottomLinks 
            categoriesLoading={categoriesLoading}
            />
        </div>
        </div>

    )
}

export default Logo;