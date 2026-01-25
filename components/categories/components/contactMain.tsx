import Image from "next/image";
import Link from "next/link";

type ContactMainProps = {
  showPopup: boolean;
};

const ContactMain = ({ showPopup }: ContactMainProps) => {
  return (
    <section
      id="kontakt-main"
      style={{ fontFamily: '"Poppins", sans-serif' }}
      className="
        w-full min-w-[20rem] bg-black
        px-5 py-25
        sm:px-20
        md:px-30
        lg:px-40
        xl:px-50
        2xl:px-50
      "
    >
      {/* Avatar */}
      <div
        className={`
          mx-auto cursor-pointer ease-in-out
          ${showPopup ? "transition-none" : "transition-all duration-400"}
        `}
      >
        <Image
          src="/images/gabi.png"
          alt="Gabriela Potentas"
          width={100}
          height={100}
          quality={100}
          className="mx-auto rounded-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
        />
      </div>

      {/* Name */}
      <div className="mt-5 flex text-white">
        <span className="mx-auto text-center text-2xl font-light uppercase">
          Gabriela Potentas
        </span>
      </div>

      {/* Description */}
      <div className="mx-auto mt-5 max-w-4xl px-14 text-center text-sm font-light text-white">
        <p>
          Jestem fotografką z Poznania i wierzę, że najważniejszy jest storytelling
          na zdjęciach, a w moich portretach staram się wydobyć naturalność oraz
          autentyczność. Eksploruję zarówno świat fantasy, jak i codzienność – od
          fotografii ulicznej po kreacyjne sesje inspirowane wyobraźnią.
          Zajmuję się także fotografią lifestyle, która oddaje prawdziwe chwile i
          pozwala opowiedzieć niepowtarzalne historie.
        </p>

        <br />

        <p>Skontaktuj się ze mną, a razem stworzymy coś pięknego!</p>
      </div>
      <div className="flex justify-center space-x-5 mt-5">
            <Link href="mailto:deszczh@gmail.com"><Image  
                src="/icons/mail-contact.svg"
                alt="mail"
                width={20}
                height={20}
            /></Link>
              <Link href="https://www.instagram.com/shotbygaba" target="_blank"><Image
                src="/icons/instagram-contact.svg"
                alt="instagram"
                width={20}
                height={20}
            /></Link>
      </div>
      <div className="flex justify-center">
                 <Image
                src="/icons/right-arrow.svg"
                alt="right-arrow"
                width={30}
                height={30}
                className="mx-auto absolute mt-12"
            />
      </div>
    </section>
  );
};

export default ContactMain;
