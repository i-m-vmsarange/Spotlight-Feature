//

var box = document.querySelector(".box");
var love = document.querySelector("#love");

document.addEventListener("mousemove", (e) => {
  love.style.left = e.x + "px";
  love.style.top = e.y + "px";

  box.style.setProperty("--x", e.clientX + "px");
  box.style.setProperty("--y", e.clientY + "px");
});
