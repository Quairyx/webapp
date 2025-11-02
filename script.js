const tg = window.Telegram.WebApp;
tg.expand(); // розгорнути апп на весь екран

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const direction = btn.dataset.direction;
    tg.sendData(direction); // Надсилає дані в бот
    tg.close(); // Закрити після вибору
  });
});
