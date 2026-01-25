import Category from "./components/category";

type CategoriesProps = {
  categories: any[];
  folders: any;
  categoriesCurrentIndex: number;
  images: any;
  setCategoriesCurrentIndex: (index: number) => void;
  setSplashImageLoaded: (value: boolean) => void;
  setShowPopup: (value: boolean) => void;
  setSelectedFolder: (folder: any) => void;
  splashImageLoaded: boolean;
};

const Categories = ({
  categories,
  folders,
  categoriesCurrentIndex,
  images,
  setCategoriesCurrentIndex,
  setSplashImageLoaded,
  setShowPopup,
  setSelectedFolder,
  splashImageLoaded,
}: CategoriesProps) => {
  return (
    <div className="w-full bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {categories.map((category, index) => (
          <Category
            key={index}
            index={index}
            category={category}
            folders={folders}
            categoriesCurrentIndex={categoriesCurrentIndex}
            images={images}
            splashImageLoaded={splashImageLoaded}
            setCategoriesCurrentIndex={setCategoriesCurrentIndex}
            setSplashImageLoaded={setSplashImageLoaded}
            setShowPopup={setShowPopup}
            setSelectedFolder={setSelectedFolder}
          />
        ))}
      </div>
    </div>
  );
};

export default Categories;
