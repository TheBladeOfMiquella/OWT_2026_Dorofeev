async function showProgram() {
  const list = document.querySelector("#people");

  try {
    const response = await fetch("data/program.json");
    if (!response.ok) throw new Error("Ошибка загрузки программы");
    const program = await response.json();

    document.querySelector("#program-name").textContent = program.name;
    document.querySelector("#description").textContent = program.description;
    document.querySelector("#program-link").href = program.url;

    for (const person of program.people) {
      let links = "";
      for (const link of person.links) {
        links += `<a class="d-block" href="${link.url}">${link.text}</a>`;
      }
      list.innerHTML += `
        <div class="col">
          <article class="card card-body h-100">
            <img class="portrait" src="${person.photo}" alt="${person.name}">
            <p class="mb-1">${person.role}</p>
            <h3>${person.name}</h3>
            <p>${person.emailLabel}<br><a href="mailto:${person.email}">${person.email}</a></p>
            <div class="mt-auto">${links}</div>
          </article>
        </div>`;
    }
  } catch (error) {
    list.textContent = "Не удалось открыть сведения о программе. Обновите страницу.";
    console.error(error);
  }
}

showProgram();
