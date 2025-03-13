const getCategoryColors = () => {
   const categoryColors: any = {
        0: { start: "#6896EF", end: "#315FB6" }, // Blue gradient
        1: { start: "#F3AA8A", end: "#C17250" }, // Peach gradient
        2: { start: "#BBA1ED", end: "#805DC5" }, // Purple gradient
        3: { start: "#90C0AB", end: "#438669" }, // Green gradient
        4: { start: "#F8D66D", end: "#E0A931" }, // Warm yellow-orange gradient
        5: { start: "#E37FA0", end: "#B34F74" }, // Soft pink-red gradient
        6: { start: "#82D4E9", end: "#4B97C9" }, // Teal-cyan gradient
        7: { start: "#A2E38D", end: "#65A25E" }, // Fresh lime-green gradient
      };
     return categoryColors;
}

export default getCategoryColors;