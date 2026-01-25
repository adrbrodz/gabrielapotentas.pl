import { setServers } from "dns";
import Popup from "../popup/popup";
import StickyHeader from "./stickyHeader";

const Sticky = ({ categories, images, selectedFolder, showPopup, setShowPopup,
setSelectedFolder}: any) => {

  return (
    <div className="sticky-header">
      <Popup
        showPopup={showPopup}
        setShowPopup={setShowPopup}
        selectedFolder={selectedFolder}
        images={images}
        setSelectedFolder={setSelectedFolder}
      />
      {/*
        <StickyHeader categories={categories}/>
      */}
    </div>
  )
}

export default Sticky;