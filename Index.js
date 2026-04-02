console.log("Portfolio Loaded");

document.querySelectorAll("nav a").forEach(link => {
link.addEventListener("click", function(){
console.log("Section opened");
});
});