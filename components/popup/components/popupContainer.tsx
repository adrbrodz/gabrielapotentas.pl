import CloseButton from "./closeButton";
import PopupContact from "./popupContact";
import PopupDescription from "./popupDescription";
import PopupHeader from "./popupHeader";
import PopupImages from "./popupImages";

const PopupContainer = ({ setShowPopup, selectedFolder, images }: any) => {
    return(
        <div className="popup-container">
            <CloseButton setShowPopup={setShowPopup} />
            <PopupHeader selectedFolder={selectedFolder} />
            {
               // <PopupDescription 
               // images={images}
                //selectedFolder={selectedFolder}
            ///>
}
            <PopupImages
                images={images}
                selectedFolder={selectedFolder}
            />
            <PopupContact />
        </div>
    )
}

export default PopupContainer;