import PopupBackground from "./components/popupBackground"
import PopupContent from "./components/popupContent"

const Popup = ({showPopup, setShowPopup, selectedFolder, images}: any) => {
    return(
        <div style={{ visibility: !showPopup ? "hidden" : undefined }}>
        <PopupBackground/>
        <PopupContent
          setShowPopup={setShowPopup}
          selectedFolder={selectedFolder}
          images={images}
        />
      </div>
    )
}

export default Popup;