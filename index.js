let btn = document.getElementById("mySubmit");
let paragraph = document.getElementById("paragraph");

btn.onclick = function(){
    paragraph.textContent = "Button Pressed!";
}