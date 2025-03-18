import Image from "next/image";

const CloseButton = ({setShowPopup, setSelectedFolder}: any) => {
    return(
        <div
        onClick={() => {setShowPopup(false); setSelectedFolder("")}}
        className="rounded-full hover:bg-gray-500 duration-200 cursor-pointer
         ease-in-out transition-colors bg-[#343434] opacity-80 w-[3.2rem] h-[3.2rem] 
         flex mt-1 absolute">
        <button className="h-[1.6rem] w-[1.6rem] flex m-auto cursor-pointer"
          onClick={() => {setShowPopup(false); setSelectedFolder("")}}
        >
          <Image
            src={'/icons/close.svg'}
            height={100}
            width={100}
            alt={"close button"}
          />
        </button>
      </div>
    )
}

export default CloseButton;