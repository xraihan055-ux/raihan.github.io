function showPage(pageId, btn) {

  let pages = document.querySelectorAll(".page");
  pages.forEach(p => p.classList.remove("active"));

  document.getElementById(pageId).classList.add("active");

  let buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach(b => b.classList.remove("active-btn"));

  if (btn) btn.classList.add("active-btn");
}