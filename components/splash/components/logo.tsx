import BottomLinks from "./bottomLinks";

type LogoProps = {
  categoriesLoading: boolean;
};

const containerBase =
  `absolute right-0 mt-10 pr-10 text-right font-light text-white
   sm:pr-14 md:pr-14 lg:pr-14 xl:pr-14 2xl:pr-14
   text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl
   cursor-pointer drop-shadow-xl
   opacity-0 transition-opacity duration-[2500ms] delay-1000 ease-in-out`;

const Logo = ({ categoriesLoading }: LogoProps) => {
  const visible = !categoriesLoading ? "opacity-100" : "";

  return (
    <div
      style={{ fontFamily: '"Poppins", sans-serif' }}
      className={`${containerBase} ${visible}`}
    >
      <span className="block">
        GABRIELA
        <br />
        <span
          onClick={() => window.location.reload()}
          className="inline-block cursor-pointer"
        >
          POTENTAS
        </span>
      </span>

      <BottomLinks categoriesLoading={categoriesLoading} />
    </div>
  );
};

export default Logo;
