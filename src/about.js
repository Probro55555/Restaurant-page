export default function about() {

    const content = document.querySelector("#content");
    content.innerHTML = "";

    const what = document.createElement("div");
    what.style.width = "750px";
    what.style.textWrap = "wrap";
    
    what.textContent = "This restaurant has been under the control of MHJ group of Industries since 1999. Since then, we have made it our mission to provide tasty,affordable and hygenic food.";
    what.style.fontSize = "50px"
    
    
    
    
    content.appendChild(what);
}