const dialog = document.querySelector(".dialog");
const openBtn = document.querySelector(".open_btn");
const closeBtn = document.querySelector(".close_btn");

openBtn.addEventListener("click", () => {
  dialog.showModal();
});

closeBtn.addEventListener("click", () => {
  dialog.close();
});
