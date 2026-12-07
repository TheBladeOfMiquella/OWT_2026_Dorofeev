const list = document.querySelector("#games");
const filters = document.querySelector("#filters");
const count = document.querySelector("#count");
let games = [];

function showGames() {
  const query = document.querySelector("#query").value.trim().toLowerCase();
  const min = document.querySelector("#min-price").valueAsNumber;
  const max = document.querySelector("#max-price").valueAsNumber;
  const players = document.querySelector("#players").valueAsNumber;
  const sort = document.querySelector("#sort").value;
  list.innerHTML = "";

  if (!filters.checkValidity() || min > max) {
    count.textContent = "Проверьте границы цены и число игроков.";
    return;
  }

  const result = games.filter(game => {
    const text = `${game.name} ${game.description} ${game.price}`.toLowerCase();
    const [first, last = first] = game.players.split(/[–-]/).map(Number);
    const fitsPlayers = Number.isNaN(players) || (first <= players && players <= last);
    return text.includes(query) && !(game.price < min || game.price > max) && fitsPlayers;
  });

  if (sort === "az") result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (sort === "za") result.sort((a, b) => b.name.localeCompare(a.name, "ru"));
  if (sort === "cheap") result.sort((a, b) => a.price - b.price);
  if (sort === "expensive") result.sort((a, b) => b.price - a.price);

  count.textContent = result.length ? `Найдено игр: ${result.length}` : "Подходящих игр нет.";
  for (const game of result) {
    list.innerHTML += `
      <div class="col">
        <article class="card card-body h-100">
          <h2>${game.name}</h2>
          <p>Игроков: ${game.players}</p>
          <p>${game.description}</p>
          <p class="price mt-auto">${game.price} ₽</p>
        </article>
      </div>`;
  }
}

async function loadGames() {
  try {
    const response = await fetch("data/games.json");
    if (!response.ok) throw new Error("Ошибка загрузки каталога");
    games = await response.json();
    showGames();
    filters.addEventListener("input", showGames);
    document.querySelector("#clear").addEventListener("click", () => {
      filters.reset();
      showGames();
    });
  } catch (error) {
    list.textContent = "Не удалось открыть каталог. Обновите страницу.";
    console.error(error);
  }
}

filters.addEventListener("submit", event => event.preventDefault());
loadGames();
