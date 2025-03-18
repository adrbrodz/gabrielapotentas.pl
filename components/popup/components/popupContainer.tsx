import CloseButton from "./closeButton";
import PopupContact from "./popupContact";
import PopupDescription from "./popupDescription";
import PopupHeader from "./popupHeader";
import PopupImages from "./popupImages";

const PopupContainer = ({ setShowPopup, selectedFolder, images, setSelectedFolder, showPopup }: any) => {
    return(
        <div className="popup-container">
            <div className="fixed top-16 z-50
            sm:right-85 md:right-85 lg:right-85 xl:right-85 2xl:right-85 right-18
            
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