const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function performSearch() {
    const value = searchInput.value.trim();

    if (value) {
        alert("Searching for: " + value);
    }
}

// Expand on button click
searchBtn.addEventListener("click", (e) => {

    if (!searchBox.classList.contains("active")) {
        searchBox.classList.add("active");
        searchInput.focus();
    } else {
        performSearch();
    }

    e.stopPropagation(); // prevent outside click trigger
});

// Enter key search
searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        performSearch();
    }
});

// Click outside → collapse search
document.addEventListener("click", function (e) {

    if (!searchBox.contains(e.target)) {
        searchBox.classList.remove("active");
    }

});



searchBtn.addEventListener("click", function(e){

    if(!searchBox.classList.contains("active")){
        searchBox.classList.add("active");
        searchInput.focus();
    }

    e.stopPropagation();
});

document.addEventListener("click", function(e){

    if(!searchBox.contains(e.target)){
        searchBox.classList.remove("active");
    }

});



// keyboard accessibility
searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        performSearch();
    }
});

document.querySelectorAll(".wishlist").forEach(btn => {
    btn.addEventListener("click", function () {
        this.classList.toggle("active");

        if (this.classList.contains("active")) {
            this.innerHTML = "♥";
        } else {
            this.innerHTML = "♡";
        }
    });
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});