async function showGames() {
  const list = document.querySelector("#games");

  try {
    const response = await fetch("data/games.json");
    if (!response.ok) throw new Error("Ошибка загрузки каталога");
    const games = await response.json();

    for (const game of games) {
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
  } catch (error) {
    list.textContent = "Не удалось открыть каталог. Обновите страницу.";
    console.error(error);
  }
}

showGames();
