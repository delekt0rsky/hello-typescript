"use strict";
// main.ts
const message = "bonjour le monde, we typescriptin";
console.log(message);
// Find the element with id "app" and change its text
const appElement = document.getElementById("app");
if (appElement) {
    appElement.textContent = message;
}
