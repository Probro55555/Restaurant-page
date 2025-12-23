import paneer from "./paneer.jpeg";
import biryani from "./biryani.jpg";
import dalmakhani from "./Dal-Makhani-Blog.jpg";

export default function menu() {

    const content = document.querySelector("#content");
    const buffer = document.createElement("div");
    buffer.classList.add("buffer");
    content.innerHTML = "";
    const pan = document.createElement("div");
    pan.classList.add("paneer");
    const paim = document.createElement("img");
    paim.src = paneer;
    paim.style.height = "250px";
    paim.style.width = "400px";
    pan.textContent = "Paneer Tikka Masala";
    pan.appendChild(paim);


    const bir = document.createElement("div");
    bir.classList.add("biryani");
    const birm = document.createElement("img");
    birm.src = biryani;
    birm.style.height = "250px";
    birm.style.width = "400px";
    bir.textContent = "Veg Biryani";
    bir.appendChild(birm);

    const dal = document.createElement("div");
    dal.classList.add("dal");
    const dalm = document.createElement("img");
    dalm.src = dalmakhani;
    dalm.style.height = "250px";
    dalm.style.width = "400px";
    dal.textContent = "Dal Makhani";
    dal.appendChild(dalm);

    
    
    
    
    
    
    buffer.appendChild(pan);
    buffer.appendChild(bir);
    buffer.appendChild(dal);


    
    content.appendChild(buffer);
}