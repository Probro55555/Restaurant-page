import pic from "./resta.jpeg";



export default function home() {
    const content = document.querySelector("#content");
    content.innerHTML = "";
   document.body.style.backgroundImage = `url(${pic})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
    
   
    const intro = document.createElement("div");
    intro.textContent = "Want to eat the finest Indian food? Then what are you waiting for, MHJ Fine Dining is for you! We have over 50 dishes specially made for you";
    content.appendChild(intro);
}


