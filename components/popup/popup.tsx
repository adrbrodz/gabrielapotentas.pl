import { useEffect } from "react";
import PopupBackground from "./components/popupBackground";
import PopupContent from "./components/popupContent";

const Popup = ({ showPopup, setShowPopup, selectedFolder, images, setSelectedFolder }: any) => {
    
    useEffect(() => {
        if (showPopup) {
            document.body.style.overflow = "hidden";  // Disable scrolling
        } else {
            document.body.style.overflow = ""; // Restore scrolling
        }
        
        return () => {
            document.body.style.overflow = ""; // Cleanup when unmounting
        };
    }, [showPopup]);

    return (
        <div style={{ visibility: !showPopup ? "hidden" : "visible" }} 
        className="flex justify-center">
            <PopupBackground />
            <PopupContent
            showPopup={showPopup}
                setShowPopup={setShowPopup}
                selectedFolder={selectedFolder}
                images={images}
                setSelectedFolder={setSelectedFolder}
            />
        </div>
    );
};

export default Popup;
