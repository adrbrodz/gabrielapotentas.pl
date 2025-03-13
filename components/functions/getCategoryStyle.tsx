import getCategoryColors from "./getCategoryColors";

const getCategoryStyle = (index: number) => {
    return  {
      background: `linear-gradient(to bottom, ${getCategoryColors()[index]?.start},
       ${getCategoryColors()[index]?.end})`,
      borderRadius: "12px", // Soft rounded corners for a smooth look
  };
  }

  export default getCategoryStyle;