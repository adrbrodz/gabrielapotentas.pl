import CloseButton from "./closeButton";
import PopupContact from "./popupContact";
import PopupDescription from "./popupDescription";
import PopupHeader from "./popupHeader";
import PopupImages from "./popupImages";

const PopupContainer = ({ setShowPopup, selectedFolder, images, setSelectedFolder, showPopup }: any) => {
    return(
        <div className="popup-container">
            <div className="fixed top-16 z-50 
            sm:ml-127 md:ml-127 lg:ml-127 xl:ml-127 2xl:ml-127 right-18
            ">
                <CloseButton 
                    setShowPopup={setShowPopup}
                    setSelectedFolder={setSelectedFolder}
                />
            </div>
            <PopupHeader showPopup={showPopup} selectedFolder={selectedFolder} />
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
            <PopupContact showPopup={showPopup}/>
        </div>
    )
}

export default PopupContainer;