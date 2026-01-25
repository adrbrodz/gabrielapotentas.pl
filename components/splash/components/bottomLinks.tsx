import { useRouter } from "next/router";

type BottomLinksProps = {
  categoriesLoading: boolean;
};

const links = [
  {
    label: "O mnie",
    targetId: "kontakt-main",
    raised: true,
  },
  {
    label: "Galeria",
    targetId: "gallery",
  },
  {
    label: "Cennik",
    targetId: "cennik",
  },
  {
    label: "Kontakt",
    targetId: "kontakt-main",
  },
];

const containerBase =
  `flex-row absolute right-0 mt-10 text-right pr-10 pb-10 text-sm text-white space-y-1
   sm:pr-14 sm:pb-14 
   md:pr-14 md:pb-14 
   lg:pr-14 lg:pb-14 
   xl:pr-14 xl:pb-14 
   2xl:pr-14 2xl:pb-14 
   opacity-0 transition-opacity duration-[2500ms] delay-1000 ease-in-out`;

const linkBase =
  `font-light uppercase
   text-2xl
   transition-transform duration-300 ease-out
   origin-right
   hover:scale-120`;

const textBase =
  `text-md sm:text-md md:text-2xl lg:text-2xl xl:text-2xl text-right
   opacity-0 transition-opacity duration-[2500ms] delay-1000 ease-in-out`;

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const BottomLinks = ({ categoriesLoading }: BottomLinksProps) => {
  const router = useRouter();
  const visible = !categoriesLoading ? "opacity-100" : "";

  const handleClick = (link: any) => {
    if (link.href) {
      router.push(link.href);
      return;
    }

    if (link.targetId) {
      scrollTo(link.targetId);
    }
  };

  return (
    <div className={`${containerBase} ${visible}`}>
      {links.map((link) => (
        <div
          key={link.label}
          onClick={() => handleClick(link)}
          style={{ fontFamily: '"Poppins", sans-serif' }}
          className={`${linkBase} ${link.raised ? "-translate-y-4" : ""}`}
        >
          <p className={`${textBase} ${visible}`}>
            {link.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default BottomLinks;
