
// Get the HTML elements
const themeButton = document.getElementById("themeToggle");
const profileImage = document.getElementById("profileImage");


// Function to activate Light Mode
function setLight() {

    document.body.classList.add("light-mode");

    profileImage.src = "light.jpg";

    themeButton.textContent = "Switch to Dark Mode";

}


// Function to activate Dark Mode
function setDark() {

    document.body.classList.remove("light-mode");

    profileImage.src = "dark.jpg";

    themeButton.textContent = "Switch to Light Mode";

}


// Function to switch between themes
function toggleTheme() {

    if (document.body.classList.contains("light-mode")) {

        setDark();

    } else {

        setLight();

    }

}


// Button click event
themeButton.addEventListener("click", toggleTheme);


// Start with Dark Mode
setDark();
