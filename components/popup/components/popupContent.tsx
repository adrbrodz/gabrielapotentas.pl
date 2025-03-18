import PopupContainer from "./popupContainer";

const PopupContent = ({ setShowPopup, selectedFolder, images, setSelectedFolder, showPopup }: any) => {
    return (
        <div className="popup-content">
            <div className="flex w-[35rem] justify-center">
            <PopupContainer
            showPopup={showPopup}
                setShowPopup={setShowPopup}
                selectedFolder={selectedFolder}
                images={images}
                setSelectedFolder={setSelectedFolder}
            />
            </div>
         
        </div>
    )
}

export default PopupContent;