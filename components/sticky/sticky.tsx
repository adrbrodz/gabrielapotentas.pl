import Popup from "../popup/popup";
import StickyHeader from "./stickyHeader";

const Sticky = ({ categories, images, selectedFolder, showPopup, setShowPopup
}: any) => {

  return (
    <div className="sticky-header">
      <Popup
        showPopup={showPopup}
        setShowPopup={setShowPopup}
        selectedFolder={selectedFolder}
        images={images}
      />
      {
        //<StickyHeader categories={categories}/>
      }
    </div>
  )
}

export default Sticky;