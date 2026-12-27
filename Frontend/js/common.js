
document.addEventListener("DOMContentLoaded", function () {

    // Login Form Validation
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            const message = document.getElementById("loginMessage");

            if (!email || !password) {
                showMessage(message, "Please fill in all fields.", "danger");
                return;
            }

            showMessage(
                message,
                "Login form validated successfully. Authentication will be available in a later phase.",
                "success"
            );

        });
    }


    // Registration Form Validation
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const role = document.getElementById("userRole").value;

            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            const terms = document.getElementById("terms").checked;

            const message = document.getElementById("registerMessage");

            if (!fullName || !email || !role || !password || !confirmPassword) {
                showMessage(message, "Please fill in all fields.", "danger");
                return;
            }

            if (password.length < 8) {
                showMessage(
                    message,
                    "Password must contain at least 8 characters.",
                    "danger"
                );
                return;
            }

            if (password !== confirmPassword) {
                showMessage(
                    message,
                    "Passwords do not match.",
                    "danger"
                );
                return;
            }

            if (!terms) {
                showMessage(
                    message,
                    "Please accept the Terms and Conditions.",
                    "danger"
                );
                return;
            }

            showMessage(
                message,
                "Registration form validated successfully. Account creation will be available in a later phase.",
                "success"
            );

        });
    }


    // Footer Current Year
    document.querySelectorAll(".current-year").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });


    // Reusable Message Function
    function showMessage(element, message, type) {

        element.textContent = message;

        element.className = "alert alert-" + type;

    }

});
