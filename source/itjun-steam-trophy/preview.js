const list = document.querySelector(".list");
const progress = document.querySelector("progress");
const count = document.querySelector("output");

function updateProgress() {
  const unlocked = list.querySelectorAll("input:checked").length;
  progress.value = unlocked;
  count.value = unlocked + " / " + progress.max;
}

list.addEventListener("change", updateProgress);
window.addEventListener("pageshow", updateProgress);
