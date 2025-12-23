import "./styles.css";

import home from "./home";
import menu from "./menu";
import about from "./about";

home();

const one  = document.querySelector("#one");
const two = document.querySelector("#two");
const three = document.querySelector("#three");

one.addEventListener("click",home);
two.addEventListener("click",menu);
three.addEventListener("click",about);