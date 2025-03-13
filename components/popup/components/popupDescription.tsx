import getDescritpion from "@/components/functions/getDescription"

const PopupDescription = ({images, selectedFolder}: any) => {
    return(
        <div className="text-white ml-20 mb-5">
            { getDescritpion(images, selectedFolder) }
        </div>
    )
}

export default PopupDescription;