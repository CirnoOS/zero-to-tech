const dateElement = document.querySelector("#today-date");

if (dateElement) {
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  dateElement.dateTime = `${year}-${month}-${day}`;
  dateElement.textContent = `${year}.${month}.${day}`;
}
