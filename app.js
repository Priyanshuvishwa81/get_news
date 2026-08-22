/* =========================================================
   CONFIG
========================================================= */

const API_URL =
    "https://script.google.com/macros/s/AKfycbzyjPjmZOK4DBLhLGOX2nqTcGGUHX9PRq9KIBP8qHDo31_0kGgfo0kdl92hDJvsbchW/exec";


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
   FORM MODE SWITCH
   ========================================================= */

/*
 * Modes:
 *
 * full
 * scraper
 * article
 *
 * Common fields:
 * - sourceUrl
 * - headline
 * - image
 * - imageLinks
 * - approved
 */


/* =========================================================
   MODE ELEMENTS
========================================================= */

const modeButtons =
    document.querySelectorAll(
        ".mode-button"
    );


/* =========================================================
   MODE SWITCH FUNCTION
========================================================= */

function setFormMode(
    mode
) {

    /*
     * -----------------------------------------------
     * IMPORTANT:
     *
     * Common fields हमेशा visible रहेंगे:
     *
     * URL
     * Headline
     * Image
     * Image URL
     *
     * इनकी values कभी reset नहीं होंगी।
     * -----------------------------------------------
     */


    /* =====================================================
       FULL MODE
    ===================================================== */

    if (
        mode === "full"
    ) {

        showFullMode();

    }


    /* =====================================================
       SCRAPER MODE
    ===================================================== */

    else if (
        mode === "scraper"
    ) {

        showScraperMode();

    }


    /* =====================================================
       ARTICLE MODE
    ===================================================== */

    else if (
        mode === "article"
    ) {

        showArticleMode();

    }


    /*
     * Active button
     */

    modeButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.mode === mode
            );

        }
    );


    /*
     * Save current mode
     *
     * इससे page के दूसरे code को भी
     * current mode पता रहेगा।
     */

    window.currentFormMode =
        mode;

}


/* =========================================================
   COMMON FIELD VISIBILITY
========================================================= */

function showCommonFields() {

    /*
     * URL
     */

    showElement(
        "sourceUrl"
    );


    /*
     * Headline
     */

    showElement(
        "headline"
    );


    /*
     * Image upload पूरा form-group
     */

    const imageFilesElement =
        document.getElementById(
            "imageFiles"
        );

    if (
        imageFilesElement
    ) {

        const imageGroup =
            imageFilesElement.closest(
                ".form-group"
            );

        if (
            imageGroup
        ) {

            imageGroup.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * Image URL
     */

    showElement(
        "imageLinks"
    );


    /*
     * Approval
     *
     * अगर approval अलग section में है
     * तो पूरा section visible रहेगा।
     */

    const approvedElement =
        document.getElementById(
            "approved"
        );

    if (
        approvedElement
    ) {

        const approvalSection =
            approvedElement.closest(
                ".section"
            );

        if (
            approvalSection
        ) {

            approvalSection.classList.remove(
                "mode-hidden"
            );

        }

    }

}


/* =========================================================
   FULL MODE
========================================================= */

function showFullMode() {

    /*
     * पहले common fields दिखाओ
     */

    showCommonFields();


    /*
     * -----------------------------------------------
     * Scraped Info
     * -----------------------------------------------
     */

    const scrapedInfo =
        document.getElementById(
            "scrapedInfo"
        );

    if (
        scrapedInfo
    ) {

        const section =
            scrapedInfo.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * -----------------------------------------------
     * Posting Article
     * -----------------------------------------------
     */

    const postingArticle =
        document.getElementById(
            "postingArticle"
        );

    if (
        postingArticle
    ) {

        const section =
            postingArticle.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * -----------------------------------------------
     * Schedule
     * -----------------------------------------------
     */

    const scheduleSection =
        document.getElementById(
            "scheduleSection"
        );

    if (
        scheduleSection
    ) {

        const section =
            scheduleSection.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * -----------------------------------------------
     * Approval / Status
     * -----------------------------------------------
     */

    const approvalSection =
        document.getElementById(
            "approvalSection"
        );

    if (
        approvalSection
    ) {

        const section =
            approvalSection.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }

}


/* =========================================================
   SCRAPER MODE
========================================================= */

function showScraperMode() {

    /*
     * Common fields
     */

    showCommonFields();


    /*
     * -----------------------------------------------
     * Scraped Info = SHOW
     * -----------------------------------------------
     */

    const scrapedInfo =
        document.getElementById(
            "scrapedInfo"
        );

    if (
        scrapedInfo
    ) {

        const section =
            scrapedInfo.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * -----------------------------------------------
     * Posting Article = HIDE
     * -----------------------------------------------
     */

    hideSectionById(
        "postingArticle"
    );


    /*
     * -----------------------------------------------
     * Schedule = HIDE
     * -----------------------------------------------
     */

    hideSectionById(
        "scheduleSection"
    );


    /*
     * -----------------------------------------------
     * Status section
     *
     * Current Paused / Post Paused
     * Scraper mode में नहीं चाहिए।
     * -----------------------------------------------
     */

    hideSectionById(
        "approvalSection"
    );


    /*
     * NOTE:
     *
     * Approval checkbox को अलग action area में
     * move करने के बाद यह अलग से visible रहेगा।
     */

}


/* =========================================================
   ARTICLE MODE
========================================================= */

function showArticleMode() {

    /*
     * Common fields
     */

    showCommonFields();


    /*
     * -----------------------------------------------
     * Scraped Info = HIDE
     * -----------------------------------------------
     */

    hideSectionById(
        "scrapedInfo"
    );


    /*
     * -----------------------------------------------
     * Posting Article = SHOW
     * -----------------------------------------------
     */

    const postingArticle =
        document.getElementById(
            "postingArticle"
        );

    if (
        postingArticle
    ) {

        const section =
            postingArticle.closest(
                ".section"
            );

        if (
            section
        ) {

            section.classList.remove(
                "mode-hidden"
            );

        }

    }


    /*
     * -----------------------------------------------
     * Schedule = HIDE
     * -----------------------------------------------
     */

    hideSectionById(
        "scheduleSection"
    );


    /*
     * -----------------------------------------------
     * Status = HIDE
     * -----------------------------------------------
     */

    hideSectionById(
        "approvalSection"
    );

}


/* =========================================================
   HELPER — SHOW ELEMENT
========================================================= */

function showElement(
    id
) {

    const element =
        document.getElementById(
            id
        );

    if (
        !element
    ) {

        return;

    }


    /*
     * अगर element form-group के अंदर है
     * तो पूरा form-group दिखाओ।
     */

    const group =
        element.closest(
            ".form-group"
        );


    if (
        group
    ) {

        group.classList.remove(
            "mode-hidden"
        );

    } else {

        element.classList.remove(
            "mode-hidden"
        );

    }

}


/* =========================================================
   HELPER — HIDE ELEMENT
========================================================= */

function hideElement(
    id
) {

    const element =
        document.getElementById(
            id
        );

    if (
        !element
    ) {

        return;

    }


    const group =
        element.closest(
            ".form-group"
        );


    if (
        group
    ) {

        group.classList.add(
            "mode-hidden"
        );

    } else {

        element.classList.add(
            "mode-hidden"
        );

    }

}


/* =========================================================
   HELPER — HIDE SECTION
========================================================= */

function hideSectionById(
    id
) {

    const element =
        document.getElementById(
            id
        );

    if (
        !element
    ) {

        return;

    }


    const section =
        element.closest(
            ".section"
        );


    if (
        section
    ) {

        section.classList.add(
            "mode-hidden"
        );

    } else {

        element.classList.add(
            "mode-hidden"
        );

    }

}


/* =========================================================
   MODE BUTTON EVENTS
========================================================= */

modeButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const mode =
                    button.dataset.mode;


                if (
                    !mode
                ) {

                    return;

                }


                setFormMode(
                    mode
                );

            }
        );

    }
);


/* =========================================================
   INITIAL MODE
========================================================= */

/*
 * Page load पर Full mode.
 */

window.currentFormMode =
    "full";


/*
 * DOM ready होने के बाद mode set करें।
 */

if (
    modeButtons.length
) {

    setFormMode(
        "full"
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
