// ==========================================
// BSIT STUDENT PORTAL - script.js
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ------------------------------------------
    // 1. Sidebar Navigation
    // ------------------------------------------

    const menuLinks = document.querySelectorAll(".sidebar a");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            // Remove active class from all links
            menuLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            // Add active class to selected link
            this.classList.add("active");

            const pageName = this.textContent.trim();

            // Do not show alert for Logout
            if (pageName !== "Logout") {
                alert("You selected: " + pageName);
            }

        });

    });


    // ------------------------------------------
    // 2. Logout Confirmation
    // ------------------------------------------

    const logoutLink = Array.from(menuLinks).find(function (link) {
        return link.textContent.trim() === "Logout";
    });

    if (logoutLink) {

        logoutLink.addEventListener("click", function (event) {

            event.preventDefault();

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (confirmLogout) {
                alert("You have been logged out.");
            }

        });

    }


    // ------------------------------------------
    // 3. Display Current Date and Time
    // ------------------------------------------

    const header = document.querySelector(".header");

    if (header) {

        const dateTime = document.createElement("p");

        dateTime.id = "currentDateTime";

        header.appendChild(dateTime);

        function updateDateTime() {

            const now = new Date();

            const options = {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            };

            dateTime.textContent =
                now.toLocaleDateString("en-US", options);

        }

        updateDateTime();

    }


    // ------------------------------------------
    // 4. Announcement Interaction
    // ------------------------------------------

    const notices = document.querySelectorAll(".notice");

    notices.forEach(function (notice) {

        notice.addEventListener("click", function () {

            alert(
                "Announcement:\n\n" +
                this.textContent.trim()
            );

        });

    });


    // ------------------------------------------
    // 5. Course Table Interaction
    // ------------------------------------------

    const courseRows = document.querySelectorAll("table tr");

    courseRows.forEach(function (row, index) {

        // Skip table header
        if (index === 0) {
            return;
        }

        row.addEventListener("click", function () {

            const cells = this.querySelectorAll("td");

            if (cells.length >= 4) {

                const courseCode = cells[0].textContent;
                const subject = cells[1].textContent;
                const instructor = cells[2].textContent;
                const schedule = cells[3].textContent;

                alert(
                    "Course Information\n\n" +
                    "Course Code: " + courseCode + "\n" +
                    "Subject: " + subject + "\n" +
                    "Instructor: " + instructor + "\n" +
                    "Schedule: " + schedule
                );

            }

        });

    });


    // ------------------------------------------
    // 6. Upcoming Activities Interaction
    // ------------------------------------------

    const activities = document.querySelectorAll(
        ".activity-list li"
    );

    activities.forEach(function (activity) {

        activity.addEventListener("click", function () {

            alert(
                "Upcoming Activity:\n\n" +
                this.textContent.trim()
            );

        });

    });


    // ------------------------------------------
    // 7. Dashboard Card Interaction
    // ------------------------------------------

    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            const title = this.querySelector("p");

            if (title) {

                alert(
                    "Dashboard Information:\n\n" +
                    title.textContent.trim()
                );

            }

        });

    });


    // ------------------------------------------
    // 8. Welcome Message
    // ------------------------------------------

    setTimeout(function () {

        console.log(
            "Welcome to the BSIT Student Portal!"
        );

    }, 1000);


});