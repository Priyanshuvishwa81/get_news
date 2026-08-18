/* =========================================================
   CONFIG
========================================================= */

const API_URL =
    "https://script.google.com/macros/s/AKfycbygkxhMUNQx1y2rx-Vp6i1uEx8qulcaab-Fbk-NEXHT4QSBob4RSFRtsLPJ3pFmqLXA/exec";


/* =========================================================
   ELEMENTS
========================================================= */

const loginPage =
    document.getElementById("loginPage");

const formPage =
    document.getElementById("formPage");

const loginForm =
    document.getElementById("loginForm");

const newsForm =
    document.getElementById("newsForm");

const loginMessage =
    document.getElementById("loginMessage");

const loginButton =
    document.getElementById("loginButton");

const logoutButton =
    document.getElementById("logoutButton");

const passwordToggle =
    document.getElementById("passwordToggle");

const passwordInput =
    document.getElementById("password");

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");

const themeText =
    document.getElementById("themeText");

const toast =
    document.getElementById("toast");

const toastText =
    document.getElementById("toastText");

const toastIcon =
    document.getElementById("toastIcon");

const toastClose =
    document.getElementById("toastClose");

const resetButton =
    document.getElementById("resetButton");

const submitButton =
    document.getElementById("submitButton");

const headlineInput =
    document.getElementById("headline");

const headlineWordCount =
    document.getElementById("headlineWordCount");

const imageFiles =
    document.getElementById("imageFiles");

const dropArea =
    document.getElementById("dropArea");

const imagePreviewContainer =
    document.getElementById(
        "imagePreviewContainer"
    );

const imagePreviewGrid =
    document.getElementById(
        "imagePreviewGrid"
    );

const changeImageButton =
    document.getElementById(
        "changeImageButton"
    );

const clearImageButton =
    document.getElementById(
        "clearImageButton"
    );


/* =========================================================
   PAGE STATE
========================================================= */

function showLoginPage() {

    loginPage.classList.remove(
        "hidden"
    );

    formPage.classList.add(
        "hidden"
    );

}


function showFormPage() {

    loginPage.classList.add(
        "hidden"
    );

    formPage.classList.remove(
        "hidden"
    );

}


/* =========================================================
   INITIAL LOAD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        /*
         * Check saved login state
         */

        const loggedIn =
            sessionStorage.getItem(
                "loggedIn"
            );


        if (
            loggedIn === "true" &&
            sessionStorage.getItem(
                "sourceId"
            )
        ) {

            showFormPage();

        } else {

            /*
             * Invalid/incomplete session
             */

            sessionStorage.removeItem(
                "loggedIn"
            );

            sessionStorage.removeItem(
                "sourceId"
            );

            sessionStorage.removeItem(
                "username"
            );

            showLoginPage();

        }


        /*
         * Theme
         */

        loadTheme();


        /*
         * Headline counter
         */

        updateHeadlineWordCount();

    }
);


/* =========================================================
   LOGIN
========================================================= */

loginForm.addEventListener(
    "submit",
    loginUser
);


async function loginUser(event) {

    event.preventDefault();


    const username =
        document
            .getElementById("username")
            .value
            .trim();


    const password =
        passwordInput.value;


    /*
     * Clear old message
     */

    loginMessage.textContent = "";

    loginMessage.className =
        "login-message";


    /*
     * Basic validation
     */

    if (!username) {

        loginMessage.textContent =
            "Username is required.";

        loginMessage.classList.add(
            "error"
        );

        return;

    }


    if (!password) {

        loginMessage.textContent =
            "Password is required.";

        loginMessage.classList.add(
            "error"
        );

        return;

    }


    /*
     * Button state
     */

    loginButton.disabled = true;

    loginButton.textContent =
        "Logging in...";


    try {

        /*
         * Send login request
         * to Google Apps Script
         */

        const response =
            await fetch(
                API_URL,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "text/plain;charset=utf-8"

                    },

                    body:
                        JSON.stringify({

                            action: "login",

                            username:
                                username,

                            password:
                                password

                        })

                }
            );


        /*
         * HTTP response check
         */

        if (!response.ok) {

            throw new Error(
                "Login request failed."
            );

        }


        /*
         * Parse JSON
         */

        const result =
            await response.json();


        /*
         * Apps Script error
         */

        if (!result.success) {

            throw new Error(
                result.error ||
                "Invalid username or password."
            );

        }


        /*
         * User data
         */

        const user =
            result.user || {};


        const sourceId =
            user.sourceId;


        if (!sourceId) {

            throw new Error(
                "Login succeeded but source ID was not returned."
            );

        }


        /*
         * Save session
         */

        sessionStorage.setItem(
            "loggedIn",
            "true"
        );


        sessionStorage.setItem(
            "username",
            user.username ||
            username
        );


        sessionStorage.setItem(
            "sourceId",
            sourceId
        );


        /*
         * Success message
         */

        loginMessage.textContent =
            "Login successful.";

        loginMessage.classList.add(
            "success"
        );


        /*
         * Show form
         */

        setTimeout(
            () => {

                showFormPage();

            },
            300
        );


    } catch (error) {

        console.error(
            "Login error:",
            error
        );


        /*
         * Clear invalid session
         */

        sessionStorage.removeItem(
            "loggedIn"
        );

        sessionStorage.removeItem(
            "username"
        );

        sessionStorage.removeItem(
            "sourceId"
        );


        loginMessage.textContent =
            error.message ||
            "Login failed.";

        loginMessage.classList.add(
            "error"
        );


    } finally {

        loginButton.disabled =
            false;

        loginButton.textContent =
            "Login";

    }

}


/* =========================================================
   PASSWORD SHOW / HIDE
========================================================= */

passwordToggle.addEventListener(
    "click",
    () => {

        if (
            passwordInput.type ===
            "password"
        ) {

            passwordInput.type =
                "text";

            passwordToggle.textContent =
                "Hide";

        } else {

            passwordInput.type =
                "password";

            passwordToggle.textContent =
                "Show";

        }

    }
);


/* =========================================================
   LOGOUT
========================================================= */

logoutButton.addEventListener(
    "click",
    () => {

        /*
         * Clear session
         */

        sessionStorage.removeItem(
            "loggedIn"
        );

        sessionStorage.removeItem(
            "username"
        );

        sessionStorage.removeItem(
            "sourceId"
        );


        /*
         * Reset form
         */

        newsForm.reset();

        clearImages();

        updateHeadlineWordCount();


        /*
         * Login page
         */

        showLoginPage();


        /*
         * Clear login fields
         */

        document
            .getElementById("username")
            .value = "";

        passwordInput.value = "";

        loginMessage.textContent = "";

        loginMessage.className =
            "login-message";

    }
);


/* =========================================================
   THEME
========================================================= */

function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            "theme"
        );


    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

        updateThemeButton(
            true
        );

    } else {

        document.body.classList.remove(
            "dark"
        );

        updateThemeButton(
            false
        );

    }

}


function toggleTheme() {

    const isDark =
        document.body.classList.toggle(
            "dark"
        );


    localStorage.setItem(
        "theme",
        isDark
            ? "dark"
            : "light"
    );


    updateThemeButton(
        isDark
    );

}


function updateThemeButton(
    isDark
) {

    if (isDark) {

        themeIcon.textContent =
            "☀";

        themeText.textContent =
            "Light";

    } else {

        themeIcon.textContent =
            "☾";

        themeText.textContent =
            "Dark";

    }

}


themeToggle.addEventListener(
    "click",
    toggleTheme
);


/* =========================================================
   SHOW / HIDE SECTIONS
========================================================= */

document
    .querySelectorAll(
        ".show-hide-button"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const targetId =
                        button.dataset.target;


                    const target =
                        document.getElementById(
                            targetId
                        );


                    if (!target) {

                        return;

                    }


                    const hidden =
                        target.classList.toggle(
                            "hidden"
                        );


                    button.textContent =
                        hidden
                            ? "Show"
                            : "Hide";

                }
            );

        }
    );


/* =========================================================
   HEADLINE WORD COUNT
========================================================= */

headlineInput.addEventListener(
    "input",
    updateHeadlineWordCount
);


function updateHeadlineWordCount() {

    const value =
        headlineInput.value.trim();


    let words =
        value
            ? value.split(/\s+/)
            : [];


    /*
     * Maximum 50 words
     */

    if (
        words.length > 50
    ) {

        headlineInput.value =
            words
                .slice(0, 50)
                .join(" ");

    }


    headlineWordCount.textContent =
        headlineInput.value.trim()
            ? headlineInput.value
                .trim()
                .split(/\s+/)
                .length
            : 0;

}


/* =========================================================
   IMAGE FILE SELECT
========================================================= */

imageFiles.addEventListener(
    "change",
    () => {

        handleImageFiles(
            imageFiles.files
        );

    }
);


/* =========================================================
   IMAGE CLICK
========================================================= */

dropArea.addEventListener(
    "click",
    () => {

        imageFiles.click();

    }
);


changeImageButton.addEventListener(
    "click",
    () => {

        imageFiles.click();

    }
);


/* =========================================================
   DRAG & DROP
========================================================= */

dropArea.addEventListener(
    "dragover",
    event => {

        event.preventDefault();

        dropArea.classList.add(
            "dragging"
        );

    }
);


dropArea.addEventListener(
    "dragleave",
    () => {

        dropArea.classList.remove(
            "dragging"
        );

    }
);


dropArea.addEventListener(
    "drop",
    event => {

        event.preventDefault();

        dropArea.classList.remove(
            "dragging"
        );


        handleImageFiles(
            event.dataTransfer.files
        );

    }
);


/* =========================================================
   HANDLE IMAGES
========================================================= */

let selectedImageFiles = [];


function handleImageFiles(
    files
) {

    const selected =
        Array.from(
            files || []
        );


    const imageOnly =
        selected.filter(
            file =>
                file.type.startsWith(
                    "image/"
                )
        );


    if (
        !imageOnly.length
    ) {

        showToast(
            "error",
            "Please select image files only."
        );

        return;

    }


    selectedImageFiles =
        imageOnly;


    renderImagePreviews();

}


/* =========================================================
   IMAGE PREVIEW
========================================================= */

function renderImagePreviews() {

    imagePreviewGrid.innerHTML =
        "";


    if (
        !selectedImageFiles.length
    ) {

        imagePreviewContainer
            .classList.add(
                "hidden"
            );

        dropArea
            .classList.remove(
                "hidden"
            );

        return;

    }


    imagePreviewContainer
        .classList.remove(
            "hidden"
        );

    dropArea
        .classList.add(
            "hidden"
        );


    selectedImageFiles.forEach(
        file => {

            const url =
                URL.createObjectURL(
                    file
                );


            const wrapper =
                document.createElement(
                    "div"
                );

            wrapper.className =
                "image-preview";


            const image =
                document.createElement(
                    "img"
                );

            image.src =
                url;

            image.alt =
                file.name;


            const name =
                document.createElement(
                    "span"
                );

            name.textContent =
                file.name;


            wrapper.appendChild(
                image
            );

            wrapper.appendChild(
                name
            );


            imagePreviewGrid.appendChild(
                wrapper
            );

        }
    );

}


/* =========================================================
   CLEAR IMAGES
========================================================= */

function clearImages() {

    selectedImageFiles = [];

    imageFiles.value = "";

    imagePreviewGrid.innerHTML =
        "";

    imagePreviewContainer
        .classList.add(
            "hidden"
        );

    dropArea
        .classList.remove(
            "hidden"
        );

}


clearImageButton.addEventListener(
    "click",
    clearImages
);


/* =========================================================
   SUBMIT NEWS
========================================================= */

newsForm.addEventListener(
    "submit",
    submitNews
);


async function submitNews(event) {

    event.preventDefault();


    /* =====================================================
       API URL CHECK
    ===================================================== */

    if (
        !API_URL
    ) {

        showToast(
            "error",
            "Google Apps Script URL is not configured."
        );

        return;

    }


    /* =====================================================
       LOGIN CHECK
    ===================================================== */

    const loggedIn =
        sessionStorage.getItem(
            "loggedIn"
        );


    const sourceId =
        sessionStorage.getItem(
            "sourceId"
        );


    if (
        loggedIn !== "true" ||
        !sourceId
    ) {

        showToast(
            "error",
            "Your login session has expired. Please login again."
        );


        showLoginPage();


        return;

    }


    /* =====================================================
       BUTTON STATE
    ===================================================== */

    submitButton.disabled =
        true;

    resetButton.disabled =
        true;

    submitButton.textContent =
        "Submitting...";


    try {

        /* =================================================
           FORM VALUES
        ================================================= */

        const sourceUrl =
            document
                .getElementById(
                    "sourceUrl"
                )
                .value
                .trim();


        /*
         * scrapedTitle
         *
         * HTML में अभी यह element नहीं है,
         * इसलिए optional रखा गया है।
         */

        const scrapedTitle =
            document
                .getElementById(
                    "scrapedTitle"
                )
                ?.value
                ?.trim() || "";


        const scrapedContent =
            document
                .getElementById(
                    "scrapedContent"
                )
                .value
                .trim();


        const headline =
            document
                .getElementById(
                    "headline"
                )
                .value
                .trim();


        /*
         * caption
         *
         * HTML में अभी यह element नहीं है,
         * इसलिए optional रखा गया है।
         */

        const caption =
            document
                .getElementById(
                    "caption"
                )
                ?.value
                ?.trim() || "";


        const info =
            document
                .getElementById(
                    "info"
                )
                .value
                .trim();


        const hashtags =
            document
                .getElementById(
                    "hashtags"
                )
                .value
                .split(",")
                .map(
                    item =>
                        item.trim()
                )
                .filter(Boolean);


        const imageLinks =
            document
                .getElementById(
                    "imageLinks"
                )
                .value
                .split(
                    /[\n,]+/
                )
                .map(
                    item =>
                        item.trim()
                )
                .filter(Boolean);


        const scheduleAt =
            document
                .getElementById(
                    "scheduleAt"
                )
                .value;


        const approved =
            document
                .getElementById(
                    "approved"
                )
                .checked;


        const currentPaused =
            document
                .getElementById(
                    "currentPaused"
                )
                .checked;


        const postPaused =
            document
                .getElementById(
                    "postPaused"
                )
                .checked;


        /* =================================================
           PAYLOAD
        ================================================= */

        const payload = {

            action:
                "submit",

            sourceUrl,

            scrapedTitle,

            scrapedContent,

            headline,

            caption,

            info,

            hashtags,

            imageLinks,

            scheduleAt:
                scheduleAt
                    ? new Date(
                        scheduleAt
                    ).toISOString()
                    : null,

            approved,

            currentPaused,

            postPaused,

            /*
             * यह login के बाद Apps Script से मिला है।
             */

            sourceId

        };


        console.log(
            "Sending payload:",
            payload
        );


        /* =================================================
           SEND TO APPS SCRIPT
        ================================================= */

        const response =
            await fetch(
                API_URL,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "text/plain;charset=utf-8"

                    },

                    body:
                        JSON.stringify(
                            payload
                        )

                }
            );


        if (!response.ok) {

            throw new Error(
                "Server request failed."
            );

        }


        /* =================================================
           RESPONSE
        ================================================= */

        const result =
            await response.json();


        if (
            !result.success
        ) {

            throw new Error(
                result.error ||
                "Failed to save news."
            );

        }


        /* =================================================
           SUCCESS
        ================================================= */

        showToast(
            "success",
            "News saved successfully."
        );


        console.log(
            "Google Sheet ID:",
            result.id
        );


        /* =================================================
           RESET FORM
        ================================================= */

        newsForm.reset();

        clearImages();

        updateHeadlineWordCount();


    } catch (error) {

        console.error(
            "Submit error:",
            error
        );


        /*
         * अगर session/source invalid हो गया
         */

        if (
            error.message
                .toLowerCase()
                .includes(
                    "source"
                )
        ) {

            sessionStorage.removeItem(
                "loggedIn"
            );

            sessionStorage.removeItem(
                "username"
            );

            sessionStorage.removeItem(
                "sourceId"
            );

            showLoginPage();

        }


        showToast(
            "error",
            error.message ||
            "Failed to submit news."
        );


    } finally {

        submitButton.disabled =
            false;

        resetButton.disabled =
            false;

        submitButton.textContent =
            "Submit";

    }

}


/* =========================================================
   RESET
========================================================= */

resetButton.addEventListener(
    "click",
    () => {

        newsForm.reset();

        clearImages();

        updateHeadlineWordCount();

        showToast(
            "success",
            "Form reset."
        );

    }
);


/* =========================================================
   TOAST
========================================================= */

function showToast(
    type,
    message
) {

    toast.classList.remove(
        "hidden",
        "success",
        "error"
    );


    toast.classList.add(
        type
    );


    toastText.textContent =
        message;


    toastIcon.textContent =
        type === "success"
            ? "✓"
            : "!";


    /*
     * Auto hide
     */

    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            hideToast,
            3000
        );

}


function hideToast() {

    toast.classList.add(
        "hidden"
    );

}


toastClose.addEventListener(
    "click",
    hideToast
);
