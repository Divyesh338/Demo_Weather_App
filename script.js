const valueSearch = document.querySelector("#valueSearch");
const city = document.querySelector("#city");
const temperature = document.querySelector("#temperature");
const description = document.querySelector("#description");
const clouds = document.querySelector("#clouds");
const humidity = document.querySelector("#humidity");
const pressure = document.querySelector("#pressure");
const form = document.querySelector("form");
const main = document.querySelector("main");

const API_KEY = "9505fd1df737e20152fbd78cdb289b6a";
const API_URL =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=" +
  API_KEY;

gsap.from("main", {
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)",
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (valueSearch.value.trim()) {
    searchWeather(valueSearch.value.trim());
  }
});

function searchWeather(cityName) {
  fetch(API_URL + "&q=" + cityName)
    .then((res) => res.json())
    .then((data) => {
      if (data.cod === 200) {
        updateUI(data);
        animateWeather();
      } else {
        errorShake();
      }
      valueSearch.value = "";
    })
    .catch(errorShake);
}

function updateUI(data) {
  city.querySelector("figcaption").innerText = data.name;
  city.querySelector(
    "img"
  ).src = `https://flagsapi.com/${data.sys.country}/shiny/32.png`;

  temperature.querySelector(
    "img"
  ).src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  temperature.querySelector("span").innerText = Math.round(data.main.temp);
  description.innerText = data.weather[0].description;

  clouds.innerText = data.clouds.all;
  humidity.innerText = data.main.humidity;
  pressure.innerText = data.main.pressure;
}

function animateWeather() {
  gsap.from(".name", { y: -20, opacity: 0, duration: 0.6 });
  gsap.from(".tempreture img", {
    scale: 0,
    rotation: 360,
    duration: 1,
    ease: "elastic.out(1,0.4)",
  });

  gsap.from("ul li", {
    y: 30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.6,
  });
}

function errorShake() {
  gsap.fromTo(
    main,
    { x: -10 },
    {
      x: 10,
      duration: 0.1,
      repeat: 5,
      yoyo: true,
      clearProps: "x",
    }
  );
}

searchWeather("Washington");
