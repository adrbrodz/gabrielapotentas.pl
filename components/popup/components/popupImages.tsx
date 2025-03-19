import Image from "next/image"
import getPopupImages from "@/components/functions/getPopupImages"

const PopupImages = ({images, selectedFolder}: any) => {
    return(
        <div className="rounded w-full bg-black">
        {
            getPopupImages(images, selectedFolder)
                .filter((image: any) => image.mimeType.includes("image"))
                .map((image: any, index: number) =>
                    <Image
                        className="min-w-[20rem]"
                        key={index}
                        height={10000}
                        width={10000}
                        quality={100}
                        alt={image.id}
                        priority
                        src={`https://lh3.googleusercontent.com/d/` + image.id}
                    />
                )}
    </div>
    )
}

export default PopupImages;