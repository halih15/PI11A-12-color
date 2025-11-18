function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  const hex =
    "#" +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("");
  return hex;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("changeBtn");
  const code = document.getElementById("colorCode");

  btn.addEventListener("click", () => {
    const c = randomColor();
    document.body.style.backgroundColor = c;
    code.textContent = c;
  });
});
