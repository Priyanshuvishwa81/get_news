"use strict";


/* ============================================================
   CONFIG
============================================================ */

/*
 * अभी खाली रखा है।
 *
 * बाद में यहाँ तुम्हारा Google Apps Script URL आएगा:
 *
 * const API_URL =
 *     "https://script.google.com/macros/s/XXXXX/exec";
 */

const API_URL = "";


/* ============================================================
   DOM
============================================================ */

const loginPage =
    document.getElementById("loginPage");

const formPage =
    document.getElementById("formPage");

const loginForm =
    document.getElementById("loginForm");

const loginButton =
    document.getElementById("loginButton");

const loginMessage =
    document.getElementById("loginMessage");

const passwordToggle =
    document.getElementById("passwordToggle");

const passwordInput =
    document.getElementById("password");

const logoutButton =
    document.getElementById("logoutButton");

const newsForm =
    document.getElementById("newsForm");

const submitButton =
    document.getElementById("submitButton");

const resetButton =
    document.getElementById("resetButton");

const headline =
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

const imageLinks =
    document.getElementById(
        "imageLinks"
    );

const toast =
    document.getElementById("toast");

const toastIcon =
    document.getElementById(
        "toastIcon"
    );

const toastText =
    document.getElementById(
        "toastText"
    );

const toastClose =
    document.getElementById(
        "toastClose"
    );

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

const themeIcon =
    document.getElementById(
        "themeIcon"
    );

const themeText =
    document.getElementById(
        "themeText"
    );


/* ============================================================
   STATE
============================================================ */

let selectedFiles = [];

let toastTimer = null;


/* ============================================================
   INITIAL FORM
============================================================ */

const initialFormValues = {
    sourceUrl: "",
    scrapedTitle: "",
    scrapedContent: "",
    headline: "",
    caption: "",
    info: "",
    hashtags: "",
    imageLinks: "",
    scheduleAt: "",
    approved: false,
    currentPaused: false,
    postPaused: false
};


/* ============================================================
   INITIALIZE
============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupTheme();

        setupLogin();

        setupPasswordToggle();

        setupLogout();

        setupSectionToggles();

        setupHeadlineCounter();

        setupImageUpload();

        setupImageUrl();

        setupReset();

        setupToast();

        checkSession();

    }
);


/* ============================================================
   LOGIN
============================================================ */

function setupLogin() {

    loginForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            const username =
                document
                    .getElementById(
                        "username"
                    )
                    .value
                    .trim();

            const password =
                passwordInput.value;


            if (!username || !password) {

                showLoginMessage(
                    "Username and password are required.",
                    "error"
                );

                return;
            }


            loginButton.disabled = true;

            loginButton.textContent =
                "Logging in...";


            try {

                /*
                 * -------------------------------------------------
                 * TEMPORARY FRONTEND LOGIN
                 *
                 * सिर्फ frontend UI test करने के लिए।
                 *
                 * बाद में इसे Apps Script API call से replace
                 * करेंगे।
                 * -------------------------------------------------
                 */

                if (!API_URL) {

                    if (
                        username === "test" &&
                        password === "1234"
                    ) {

                        const session = {

                            token:
                                "temporary-test-token",

                            sourceId:
                                "SRC001",

                            sourceName:
                                "Test Source",

                            expiresAt:
                                Date.now() +
                                60 * 60 * 1000

                        };


                        saveSession(
                            session
                        );

                        showFormPage();

                        loginForm.reset();

                    } else {

                        showLoginMessage(
                            "Invalid username or password.",
                            "error"
                        );

                    }

                    return;
                }


                /*
                 * -------------------------------------------------
                 * REAL APPS SCRIPT LOGIN
                 * -------------------------------------------------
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

                            body: JSON.stringify({
                                action: "login",
                                username,
                                password
                            })
                        }
                    );


                const data =
                    await response.json();


                if (!data.success) {

                    throw new Error(
                        data.error ||
                        "Login failed."
                    );

                }


                saveSession({

                    token:
                        data.token,

                    sourceId:
                        data.sourceId,

                    sourceName:
                        data.sourceName,

                    expiresAt:
                        data.expiresAt

                });


                showFormPage();

                loginForm.reset();

            } catch (error) {

                showLoginMessage(
                    error.message ||
                    "Unable to login.",
                    "error"
                );

            } finally {

                loginButton.disabled =
                    false;

                loginButton.textContent =
                    "Login";

            }

        }
    );

}


/* ============================================================
   SESSION
============================================================ */

function saveSession(session) {

    sessionStorage.setItem(
        "news_session",
        JSON.stringify(session)
    );

}


function getSession() {

    const raw =
        sessionStorage.getItem(
            "news_session"
        );


    if (!raw) {
        return null;
    }


    try {

        const session =
            JSON.parse(raw);


        if (
            session.expiresAt &&
            Date.now() >
            session.expiresAt
        ) {

            sessionStorage.removeItem(
                "news_session"
            );

            return null;

        }


        return session;

    } catch {

        sessionStorage.removeItem(
            "news_session"
        );

        return null;

    }

}


function checkSession() {

    const session =
        getSession();


    if (session) {

        showFormPage();

    } else {

        showLoginPage();

    }

}


/* ============================================================
   PAGE NAVIGATION
============================================================ */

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


function logout() {

    sessionStorage.removeItem(
        "news_session"
    );

    resetNewsForm();

    showLoginPage();

}


function setupLogout() {

    logoutButton.addEventListener(
        "click",
        logout
    );

}


/* ============================================================
   PASSWORD SHOW / HIDE
============================================================ */

function setupPasswordToggle() {

    passwordToggle.addEventListener(
        "click",
        () => {

            const isPassword =
                passwordInput.type ===
                "password";


            passwordInput.type =
                isPassword
                    ? "text"
                    : "password";


            passwordToggle.textContent =
                isPassword
                    ? "Hide"
                    : "Show";

        }
    );

}


/* ============================================================
   LOGIN MESSAGE
============================================================ */

function showLoginMessage(
    text,
    type
) {

    loginMessage.textContent =
        text;

    loginMessage.className =
        `login-message ${type}`;

}


/* ============================================================
   SECTION SHOW / HIDE
============================================================ */

function setupSectionToggles() {

    const buttons =
        document.querySelectorAll(
            ".show-hide-button"
        );


    buttons.forEach(
        (button) => {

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

}


/* ============================================================
   HEADLINE WORD COUNT
============================================================ */

function setupHeadlineCounter() {

    headline.addEventListener(
        "input",
        () => {

            const words =
                getWords(
                    headline.value
                );


            if (words.length > 50) {

                headline.value =
                    words
                        .slice(0, 50)
                        .join(" ");

            }


            updateHeadlineCounter();

        }
    );


    updateHeadlineCounter();

}


function updateHeadlineCounter() {

    const count =
        getWords(
            headline.value
        ).length;


    headlineWordCount.textContent =
        count;

}


function getWords(text) {

    const value =
        text.trim();


    if (!value) {
        return [];
    }


    return value.split(
        /\s+/
    );

}


/* ============================================================
   IMAGE UPLOAD
============================================================ */

function setupImageUpload() {

    dropArea.addEventListener(
        "click",
        () => {

            imageFiles.click();

        }
    );


    imageFiles.addEventListener(
        "change",
        () => {

            handleFiles(
                imageFiles.files
            );

        }
    );


    changeImageButton.addEventListener(
        "click",
        () => {

            imageFiles.click();

        }
    );


    clearImageButton.addEventListener(
        "click",
        clearImages
    );


    dropArea.addEventListener(
        "dragover",
        (event) => {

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
        (event) => {

            event.preventDefault();

            dropArea.classList.remove(
                "dragging"
            );


            handleFiles(
                event.dataTransfer.files
            );

        }
    );

}


function handleFiles(files) {

    const list =
        Array.from(files || []);


    const images =
        list.filter(
            (file) =>
                file.type.startsWith(
                    "image/"
                )
        );


    if (!images.length) {

        showToast(
            "error",
            "Please select only image files."
        );

        return;
    }


    selectedFiles =
        images;


    renderFilePreviews();


    showToast(
        "success",
        `${images.length} image${images.length > 1 ? "s" : ""} selected.`
    );

}


function renderFilePreviews() {

    imagePreviewGrid.innerHTML =
        "";


    imagePreviewGrid.classList.toggle(
        "single",
        selectedFiles.length === 1
    );


    selectedFiles.forEach(
        (file) => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "preview-item";


            const img =
                document.createElement(
                    "img"
                );


            const url =
                URL.createObjectURL(
                    file
                );


            img.src = url;

            img.alt =
                file.name;


            img.onload = () => {

                URL.revokeObjectURL(
                    url
                );

            };


            const name =
                document.createElement(
                    "div"
                );


            name.className =
                "preview-name";

            name.textContent =
                file.name;


            item.appendChild(
                img
            );

            item.appendChild(
                name
            );


            imagePreviewGrid.appendChild(
                item
            );

        }
    );


    imagePreviewContainer.classList.remove(
        "hidden"
    );

    dropArea.classList.add(
        "hidden"
    );

}


/* ============================================================
   IMAGE URL
============================================================ */

function setupImageUrl() {

    imageLinks.addEventListener(
        "input",
        () => {

            const urls =
                parseImageUrls(
                    imageLinks.value
                );


            /*
             * अगर URL है तो उसका preview
             * दिखाएँ।
             */

            if (
                !urls.length &&
                !selectedFiles.length
            ) {

                imagePreviewContainer.classList.add(
                    "hidden"
                );

                dropArea.classList.remove(
                    "hidden"
                );

                return;
            }


            if (
                urls.length &&
                !selectedFiles.length
            ) {

                renderUrlPreviews(
                    urls
                );

            }

        }
    );

}


function parseImageUrls(value) {

    return value
        .split(/[\n,]+/)
        .map(
            (item) =>
                item.trim()
        )
        .filter(Boolean);

}


function renderUrlPreviews(urls) {

    imagePreviewGrid.innerHTML =
        "";


    imagePreviewGrid.classList.toggle(
        "single",
        urls.length === 1
    );


    urls.forEach(
        (url) => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "preview-item";


            const img =
                document.createElement(
                    "img"
                );


            img.src =
                url;

            img.alt =
                "Public URL";


            img.onerror = () => {

                img.style.display =
                    "none";

            };


            const name =
                document.createElement(
                    "div"
                );


            name.className =
                "preview-name";

            name.textContent =
                "Public URL";


            item.appendChild(
                img
            );

            item.appendChild(
                name
            );


            imagePreviewGrid.appendChild(
                item
            );

        }
    );


    imagePreviewContainer.classList.remove(
        "hidden"
    );

    dropArea.classList.add(
        "hidden"
    );

}


/* ============================================================
   CLEAR IMAGE
============================================================ */

function clearImages() {

    selectedFiles = [];

    imageFiles.value = "";

    imageLinks.value = "";

    imagePreviewGrid.innerHTML =
        "";

    imagePreviewContainer.classList.add(
        "hidden"
    );

    dropArea.classList.remove(
        "hidden"
    );

}


/* ============================================================
   RESET
============================================================ */

function setupReset() {

    resetButton.addEventListener(
        "click",
        () => {

            resetNewsForm();

            showToast(
                "success",
                "Form reset successfully."
            );

        }
    );

}


function resetNewsForm() {

    newsForm.reset();

    clearImages();

    updateHeadlineCounter();

}


/* ============================================================
   SUBMIT
============================================================ */

newsForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const session =
            getSession();


        if (!session) {

            showLoginPage();

            showLoginMessage(
                "Your session has expired. Please login again.",
                "error"
            );

            return;
        }


        const payload =
            buildPayload();


        submitButton.disabled =
            true;

        submitButton.textContent =
            "Submitting...";


        try {

            /*
             * -------------------------------------------------
             * TEMPORARY FRONTEND TEST
             * -------------------------------------------------
             */

            if (!API_URL) {

                console.log(
                    "News payload:",
                    payload
                );


                await wait(600);


                showToast(
                    "success",
                    "News added successfully."
                );


                resetNewsForm();

                return;

            }


            /*
             * -------------------------------------------------
             * REAL APPS SCRIPT
             * -------------------------------------------------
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

                        body: JSON.stringify({

                            action:
                                "createNews",

                            token:
                                session.token,

                            data:
                                payload

                        })
                    }
                );


            const data =
                await response.json();


            if (!data.success) {

                throw new Error(
                    data.error ||
                    "Failed to add news."
                );

            }


            showToast(
                "success",
                "News added successfully."
            );


            resetNewsForm();

        } catch (error) {

            showToast(
                "error",
                error.message ||
                "Failed to add news."
            );

        } finally {

            submitButton.disabled =
                false;

            submitButton.textContent =
                "Submit";

        }

    }
);


/* ============================================================
   BUILD PAYLOAD
============================================================ */

function buildPayload() {

    const formData =
        new FormData(
            newsForm
        );


    return {

        sourceUrl:
            formData.get(
                "sourceUrl"
            ) || "",


        scrapedTitle:
            formData.get(
                "scrapedTitle"
            ) || "",


        scrapedContent:
            formData.get(
                "scrapedContent"
            ) || "",


        headline:
            formData.get(
                "headline"
            ) || "",


        caption:
            formData.get(
                "caption"
            ) || "",


        info:
            formData.get(
                "info"
            ) || "",


        hashtags:
            parseHashtags(
                formData.get(
                    "hashtags"
                ) || ""
            ),


        imageLinks:
            parseImageUrls(
                formData.get(
                    "imageLinks"
                ) || ""
            ),


        scheduleAt:
            formData.get(
                "scheduleAt"
            )
                ? new Date(
                    formData.get(
                        "scheduleAt"
                    )
                ).toISOString()
                : null,


        approved:
            document.getElementById(
                "approved"
            ).checked,


        currentPaused:
            document.getElementById(
                "currentPaused"
            ).checked,


        postPaused:
            document.getElementById(
                "postPaused"
            ).checked

    };

}


function parseHashtags(value) {

    return value
        .split(",")
        .map(
            (item) =>
                item.trim()
        )
        .filter(Boolean);

}


/* ============================================================
   TOAST
============================================================ */

function setupToast() {

    toastClose.addEventListener(
        "click",
        hideToast
    );

}


function showToast(
    type,
    text
) {

    clearTimeout(
        toastTimer
    );


    toast.className =
        `toast ${type}`;


    toastIcon.textContent =
        type === "success"
            ? "✓"
            : "!";


    toastText.textContent =
        text;


    toast.classList.remove(
        "hidden"
    );


    toastTimer =
        setTimeout(
            hideToast,
            1000
        );

}


function hideToast() {

    toast.classList.add(
        "hidden"
    );

}


/* ============================================================
   THEME
============================================================ */

function setupTheme() {

    const saved =
        localStorage.getItem(
            "news_portal_theme"
        );


    if (saved === "dark") {

        document.body.classList.add(
            "dark"
        );

    } else if (
        saved === "light"
    ) {

        document.body.classList.remove(
            "dark"
        );

    } else {

        const systemDark =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;


        if (systemDark) {

            document.body.classList.add(
                "dark"
            );

        }

    }


    updateThemeButton();


    themeToggle.addEventListener(
        "click",
        toggleTheme
    );

}


function toggleTheme() {

    document.body.classList.toggle(
        "dark"
    );


    const dark =
        document.body.classList.contains(
            "dark"
        );


    localStorage.setItem(
        "news_portal_theme",
        dark
            ? "dark"
            : "light"
    );


    updateThemeButton();

}


function updateThemeButton() {

    const dark =
        document.body.classList.contains(
            "dark"
        );


    if (dark) {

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


/* ============================================================
   UTILITY
============================================================ */

function wait(ms) {

    return new Promise(
        (resolve) =>
            setTimeout(
                resolve,
                ms
            )
    );

}