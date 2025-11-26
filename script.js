//
var body = document.querySelector("body");
var box = document.querySelector(".box");
document.addEventListener("mousemove", (e) => {
  box.style.setProperty("--x", e.clientX + "px");
  box.style.setProperty("--y", e.clientY + "px");
});
