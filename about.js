document.querySelectorAll(".subheading").forEach((heading) => {
  heading.addEventListener("mouseover", () => {
    heading.style.color = "#cc3300";
  });
  heading.addEventListener("mouseout", () => {
    heading.style.color = "#ff6600";
  });
});
