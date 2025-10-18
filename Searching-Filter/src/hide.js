export function showTableOnFocus() {
  const table = document.querySelector("#table");
  const searchBar = document.querySelector(".search");

  if (table && searchBar) {
    searchBar.addEventListener("focus", () => {
      table.style.display = "none";
    });
  }
}
