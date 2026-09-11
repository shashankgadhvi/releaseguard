// Get the form and important elements from the HTML
const projectForm = document.getElementById("projectForm");
const projectName = document.getElementById("projectName");
const baseUrl = document.getElementById("baseUrl");
const apiSpec = document.getElementById("apiSpec");

const projectNameError = document.getElementById("projectNameError");
const baseUrlError = document.getElementById("baseUrlError");
const apiSpecError = document.getElementById("apiSpecError");

const formMessage = document.getElementById("formMessage");


// Listen for the form submission
projectForm.addEventListener("submit", function (event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Clear previous error messages
    projectNameError.textContent = "";
    baseUrlError.textContent = "";
    apiSpecError.textContent = "";
    formMessage.textContent = "";

    let isValid = true;


    // -----------------------------
    // Validate Project Name
    // -----------------------------

    if (projectName.value.trim() === "") {

        projectNameError.textContent =
            "Project name is required.";

        isValid = false;

    } else if (projectName.value.trim().length < 3) {

        projectNameError.textContent =
            "Project name must contain at least 3 characters.";

        isValid = false;
    }


    // -----------------------------
    // Validate Base URL
    // -----------------------------

    if (baseUrl.value.trim() === "") {

        baseUrlError.textContent =
            "Base URL is required.";

        isValid = false;

    } else if (!isValidUrl(baseUrl.value.trim())) {

        baseUrlError.textContent =
            "Please enter a valid URL, for example https://api.example.com";

        isValid = false;
    }


    // -----------------------------
    // Validate API Specification URL
    // -----------------------------

    if (apiSpec.value.trim() === "") {

        apiSpecError.textContent =
            "API specification URL is required.";

        isValid = false;

    } else if (!isValidUrl(apiSpec.value.trim())) {

        apiSpecError.textContent =
            "Please enter a valid API specification URL.";

        isValid = false;
    }


    // -----------------------------
    // If everything is valid
    // -----------------------------

    if (isValid) {

        formMessage.textContent =
            "Project registered successfully!";

        formMessage.className = "form-message success";

        // Clear the form
        projectForm.reset();
    }

});


// Function to check whether a URL is valid
function isValidUrl(value) {

    try {

        const url = new URL(value);

        return url.protocol === "http:" ||
               url.protocol === "https:";

    } catch (error) {

        return false;
    }
}