function displayDate() 
{
  const today = new Date();

  document.getElementById("current-date").textContent =
    "Today's date: " + today.toLocaleDateString();
}

displayDate();
