function printBPattern(rows) {
  let pattern = "";
  for (let i = 0; i < rows; i++) {
    pattern += "*"; // Left border
    if (i === 0 || i === Math.floor(rows / 2) || i === rows - 1) {
      pattern += "****"; // Top, middle, bottom lines
    } else {
      pattern += "   *"; // Inner vertical line
    }
    pattern += "\n";
  }
  console.log(pattern);
}

printBPattern(7);
