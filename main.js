const button = document.querySelector("#themeButton");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
});