import replacePolishSigns from "../functions/replacePolishSigns"

const StickyHeader = ({categories}: any) => {
    return(
        <div>
        <div
        style={{ fontFamily: '"Varcon", sans-serif' }}
        className={`text-white flex p-10 px-14 text-md sm:text-md md:text-xl 
            lg:text-2xl xl:text-3xl`}>
        {
          categories.map((category: any, index: number) =>
            <div className={`flex-grow text-center uppercase font-light 
              ${index == 0 ? 'text-left' : index == categories.length - 1 ?
                'text-right' : ''}`} key={index}>
              <span className="cursor-pointer">
                {replacePolishSigns(category)}
              </span>
            </div>
          )
        }
      </div>
      <div className="flex">
        <div
          style={{ fontFamily: '"Varcon", sans-serif' }}
          className="text-md flex-row sm:text-lg text-white md:text-xl px-14 mb-10 
      lg:text-2xl xl:text-3xl space-y-2.5">
          <div className="cursor-pointer drop-shadow-xl min-w-full">O mnie</div>
          <div className="cursor-pointer drop-shadow-xl min-w-full">Kontakt</div>
        </div>
        <div
          style={{ fontFamily: '"Varcon", sans-serif' }}
          className={`text-white mb-10 right-0 text-right w-full mt-8 pr-14 
            sm:text-3xl md:text-4xl lg:text-5xl text-6xl cursor-pointer`}>
          GABRIELA <span className="text-yellow-400">POTENTAS</span>
        </div>
      </div>
      </div>
    )
}

export default StickyHeader