const pages = [
  { file: "index.html", title: "Главная" },
  { file: "catalog.html", title: "Каталог" },
  { file: "order.html", title: "Заказ" },
  { file: "program.html", title: "Об авторе" }
];

const menu = document.querySelector("#menu");
const currentFile = location.pathname.split("/").pop() || "index.html";

for (const page of pages) {
  const link = document.createElement("a");
  link.href = page.file;
  link.textContent = page.title;
  link.className = "nav-link";

  if (page.file === currentFile) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }

  menu.append(link);
}
