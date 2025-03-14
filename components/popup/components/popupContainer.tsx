import CloseButton from "./closeButton";
import PopupContact from "./popupContact";
import PopupDescription from "./popupDescription";
import PopupHeader from "./popupHeader";
import PopupImages from "./popupImages";

const PopupContainer = ({ setShowPopup, selectedFolder, images, setSelectedFolder }: any) => {
    return(
        <div className="popup-container">
            <div className="fixed top-16 z-50 right-85">
                <CloseButton 
                    setShowPopup={setShowPopup}
                    setSelectedFolder={setSelectedFolder}
                />
            </div>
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