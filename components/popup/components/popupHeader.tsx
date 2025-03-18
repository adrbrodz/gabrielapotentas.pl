import Image from "next/image";

const PopupHeader = ({selectedFolder, showPopup}: any) => {
    return(
        <div className="flex w-full mb-2 mt-5 sm:mt-0 md:mt-0 lg:mt-0 xl:mt-0 2xl:mt-0">
        <div
            onClick={() => {
                document.getElementById("kontakt")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`h-[4rem] w-[4rem] hover:h-[4.5rem]
                cursor-pointer hover:w-[4.5rem] ease-in-out ${showPopup ? "transition-all" : "transition-none"}
                 duration-400`}>
            <Image
                height={1000}
                width={1000}
                quality={100}
                alt={"gabi"}
                src={"/images/gabi.png"}
                className="min-h-[3rem] min-w-[3rem] rounded-full"
            />
        </div>

        <div className="flex-row mt-1.5 text-white ml-3.5">

            <p className="font-bold text-xl mb-[0.2rem]">
                {selectedFolder.name?.includes(".")
                    ? selectedFolder.name.slice(2,) : selectedFolder.name}
            </p>
            <p className="absolute mt-[-0.25rem]">
                <span
                    id="kontakt-link"
                    className={`cursor-pointer hover:text-lg ${showPopup ? "transition-all" : "transition-none"}
                     duration-200 ease-in-out hover:underline`}
                    onClick={() => {
                        document.getElementById("kontakt")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    Gabriela Potentas
                </span>
                <span className="mx-3 text-lg">•</span>
                <span
                        className={`cursor-pointer hover:text-lg ${showPopup ? "transition-all" : "transition-none"}
                        duration-200 ease-in-out hover:underline`}
                    onClick={() => {
                        document.getElementById("kontakt")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    Kontakt
                </span>
            </p>
        </div>

    </div>
    )
}

export default PopupHeader;