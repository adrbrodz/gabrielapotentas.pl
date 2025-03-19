import Image from "next/image";
import Link from "next/link";

const ContactMain = ({showPopup}: any) => {
    return(
        <div id="kontakt-main" className="flex-row bg-black pt-18 pb-20 px-5 sm:px-20 md:px-30 lg:px-40 xl-px:70 2xl:px-80 w-full min-w-[20rem]">
                    <div className={`min-h-[9rem] min-w-[9rem] h-[9rem] w-[9rem] hover:w-[10rem] hover:h-[10rem] mx-auto ease-in-out ${!showPopup ? "transition-all" : "transition-none"}
                 duration-400 cursor-pointer`}>
                        <Image
                            height={1000}
                            width={1000}
                            quality={100}
                            alt={"gabi"}
                            src={"/images/gabi.png"}
                            className="min-h-[3rem] min-w-[3rem] rounded-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                        />
                    </div>
                    <div className="flex-row mt-3.5 justify-center">
                        <div className="flex space-x-1.5 justify-center">
                            <Link target="_blank" className="flex"
                                href="https://www.instagram.com/shotbygaba/">
                                <div className="my-auto cursor-pointer">
                                    <Image
                                        height={1000}
                                        width={1000}
                                        quality={100}
                                        alt={"instagram"}
                                        src={"/images/instagram.svg"}
                                        className="w-[1rem] h-[1rem] mx-auto flex"
                                    />
                                </div>
                            </Link>

                            <Link target="_blank"
                                href="https://www.instagram.com/shotbygaba/">
                                <div className="text-[#646464] flex cursor-pointer
                   hover:underline">shotybygaba</div>
                            </Link>
                        </div>
                        <div className="flex space-x-1.5 justify-center">
                            <div className="flex"
                                >
                                <div className="my-auto cursor-pointer">
                                    <Image
                                        height={1000}
                                        width={1000}
                                        quality={100}
                                        alt={"email"}
                                        src={"/images/mail.svg"}
                                        className="w-[1rem] mb-[0.1rem] h-[1rem] mx-auto flex"
                                    />
                                </div>
                            </div>

                        
                                <div className="text-[#646464] flex cursor-pointer
                   hover:underline">gabpotentas@gmail.com</div>
                        
                        </div>

                    </div>
                    <div className="text-white w-full flex">
                        <span className="mx-auto mt-5 uppercase font-semibold 
                    text-3xl text-center">Gabriela Potentas</span>
                    </div>
                    <div className="text-white mt-5 text-center px-14">
                        <Image
                            src={"/images/quote2.svg"}
                            height={100}
                            width={100}
                            alt={"quote"}
                            className="absolute opacity-40 mt-[-0.05rem] ml-[-4rem] w-[2rem] h-[2rem]"
                        />
                        
                        <div className="flex mx-auto text-sm sm:text-base md:text-base lg:text-base xl:text-base 2xl:text-base">
                        Jestem fotografką z Poznania i wierzę, że najważniejszy jest storytelling na zdjęciach, a w moich portretach staram się wydobyć naturalność oraz autentyczność. Eksploruję zarówno świat fantasy, jak i codzienność – od fotografii ulicznej po kreacyjne sesje inspirowane wyobraźnią. Zajmuję się także fotografią lifestyle, która oddaje prawdziwe chwile i pozwala opowiedzieć niepowtarzalne historie.
<br/><br/>
Skontaktuj się ze mną, a razem stworzymy coś pięknego!
                            
                            </div>
                            
                    </div>
                    <Link href={"https://adrbrodz.github.io"} target="_blank">
                    <div className="text-white text-right text-xs font-extralight italic right-10 absolute mt-10">
                        by: Adrian Brodziński (adrbrodz@gmail.com)
                        </div>
                    </Link>
              
              
                </div>
    )
}

export default ContactMain;