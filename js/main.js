window.addEventListener("load", () => {
  document.getElementById("nav-ul").classList.add("active");
  document.getElementById("cyrusnet--h1").classList.add("show");
  document.getElementById("Slogan-p").classList.add("show");
  document.getElementById("mojasameh--img").classList.add("show");
  document.getElementById("moshavereh--btn").classList.add("show");
});
// ذخیره موقعیت اسکرول
window.addEventListener("scroll", () => {
  localStorage.setItem("scrollY", window.scrollY);
});

// بعد از ریلود، برگرد به همون جا
window.addEventListener("load", () => {
  const scrollY = localStorage.getItem("scrollY");

  if (scrollY !== null) {
    window.scrollTo(0, parseInt(scrollY));
  }
});
 let navitems =  fetch('/html/nav.html');

