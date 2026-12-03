document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links .active")?.classList.remove("active");
    link.classList.add("active");
  });
});

