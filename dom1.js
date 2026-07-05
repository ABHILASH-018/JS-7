const heading = document.getElementById("heading");
const input = document.getElementById("name");
const button = document.getElementById("btn");

const redBox = document.getElementById("redBox");
const blueBox = document.getElementById("blueBox");
const greenBox = document.getElementById("greenBox");
const yellowBox = document.getElementById("yellowBox");

// Greeting
button.addEventListener("click", () => {
  const name = input.value.trim();

  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  heading.textContent = `Hello, ${name}!`;
});

// Box color changes
redBox.addEventListener("click", () => {
  redBox.style.backgroundColor = "red";
});

blueBox.addEventListener("click", () => {
  blueBox.style.backgroundColor = "blue";
});

greenBox.addEventListener("click", () => {
  greenBox.style.backgroundColor = "green";
});

yellowBox.addEventListener("click", () => {
  yellowBox.style.backgroundColor = "yellow";
});