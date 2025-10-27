const text = document.getElementById("text").textContent;
document.getElementById("button").textContent = text;

document.getElementById("house-image").src = "./images/hw16ver2.jpg";

document.getElementById("adress").href = "https://www.google.com/maps/";
document.getElementById("house-image2").alt = "The picture of the house in the past";

const employeesItems = document.querySelectorAll(".employees-item");
employeesItems[0].textContent = "-";