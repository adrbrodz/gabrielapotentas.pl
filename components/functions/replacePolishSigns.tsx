const replacePolishSigns = (category: any) => {
    return(category.name.toLowerCase().replaceAll("ż", "z").replaceAll("ą", "a").replaceAll("ć", "c").replaceAll("ę", "e").replaceAll("ł","l").replaceAll("ń","n").replaceAll("ó","o").replaceAll("ź", "z"))
  }

  export default replacePolishSigns;