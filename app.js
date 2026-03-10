const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function performSearch(){
const value = searchInput.value.trim();

if(value){
alert("Searching for: " + value);
}
}

searchBtn.addEventListener("click", performSearch);

// keyboard accessibility
searchInput.addEventListener("keypress", function(e){
if(e.key === "Enter"){
performSearch();
}
});

document.querySelectorAll(".wishlist").forEach(btn => {
btn.addEventListener("click", function(){
this.classList.toggle("active");

if(this.classList.contains("active")){
this.innerHTML = "♥";
}else{
this.innerHTML = "♡";
}
});
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});