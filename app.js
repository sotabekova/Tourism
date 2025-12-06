

const burgerEl = document.getElementById("burgerbtn");
const xEl = document.getElementById("xbutton");
const ulEl = document.querySelector("ul");

burgerEl.addEventListener("click", () => {
  ulEl.classList.add("show");
  burgerEl.style.display = "none";
  xEl.style.display = "block";
});

xEl.addEventListener("click", () => {
  ulEl.classList.remove("show");
  burgerEl.style.display = "block";
  xEl.style.display = "none";
});
var map = L.map('map').setView([41.99923248966034, 63.5431800089107], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);
L.marker([41.99923248966034, 63.5431800089107]) 
  .addTo(map)
  .bindPopup("Welcome to Uzbekistan!")
  .openPopup();

  const moonSolid = document.querySelector(".fa-solid.fa-moon");
const moonRegular = document.querySelector(".fa-regular.fa-moon");

moonSolid.style.display = "block";   
moonRegular.style.display = "none"; 

moonSolid.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
  moonSolid.style.display = "none";
  moonRegular.style.display = "block";
});

moonRegular.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
  moonSolid.style.display = "block";
  moonRegular.style.display = "none";
});