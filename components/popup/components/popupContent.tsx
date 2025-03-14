import PopupContainer from "./popupContainer";

const PopupContent = ({ setShowPopup, selectedFolder, images, setSelectedFolder }: any) => {
    return (
        <div className="popup-content">
            <PopupContainer
                setShowPopup={setShowPopup}
                selectedFolder={selectedFolder}
                images={images}
                setSelectedFolder={setSelectedFolder}
            />
        </div>
    )
}

export default PopupContent;