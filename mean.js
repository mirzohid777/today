document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return;

  fetch(`https://wttr.in/${city}?format=j1`)
    .then((res) => res.json())
    .then((data) => {
      const area = data.nearest_area[0].areaName[0].value;
      const tempC = data.current_condition[0].temp_C;
      const condition = data.current_condition[0].weatherDesc[0].value;

      document.getElementById("temperature").textContent = `${tempC}°C`;
      document.getElementById("cityName").textContent = area;
      document.getElementById("condition").textContent = condition;

      const icon = document.getElementById("weatherIcon");
      const iconLower = condition.toLowerCase();

      if (iconLower.includes("rain")) {
        icon.src = "https://openweathermap.org/img/wn/10d@2x.png";
        document.body.style.background =
          "linear-gradient(to right, #4e54c8, #8f94fb)";
      } else if (iconLower.includes("cloud")) {
        icon.src = "https://openweathermap.org/img/wn/03d@2x.png";
        document.body.style.background =
          "linear-gradient(to right, #bdc3c7, #2c3e50)";
      } else if (iconLower.includes("snow")) {
        icon.src = "https://openweathermap.org/img/wn/13d@2x.png";
        document.body.style.background =
          "linear-gradient(to right, #83a4d4, #b6fbff)";
      } else if (iconLower.includes("clear") || iconLower.includes("sun")) {
        icon.src = "https://openweathermap.org/img/wn/01d@2x.png";
        document.body.style.background =
          "linear-gradient(to right, #f9d423, #ff4e50)";
      } else {
        icon.src = "https://openweathermap.org/img/wn/50d@2x.png";
        document.body.style.background =
          "linear-gradient(to right, #757f9a, #d7dde8)";
      }

      const today = new Date();
      document.getElementById("currentDate").textContent =
        today.toLocaleDateString();
    })
    .catch((err) => {
      alert("Xatolik yuz berdi, qayta urinib ko‘ring!");
      console.error(err);
    });
});
