import PopupContainer from "./popupContainer";

const PopupContent = ({ setShowPopup, selectedFolder, images, setSelectedFolder, showPopup }: any) => {
    return (
        <div className="popup-content">
            <PopupContainer
            showPopup={showPopup}
                setShowPopup={setShowPopup}
                selectedFolder={selectedFolder}
                images={images}
                setSelectedFolder={setSelectedFolder}
            />
        </div>
    )
}

export default PopupContent;