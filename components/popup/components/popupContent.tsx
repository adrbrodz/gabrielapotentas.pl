import PopupContainer from "./popupContainer";

const PopupContent = ({ setShowPopup, selectedFolder, images }: any) => {
    return (
        <div className="popup-content">
            <PopupContainer
                setShowPopup={setShowPopup}
                selectedFolder={selectedFolder}
                images={images}
            />
        </div>
    )
}

export default PopupContent;