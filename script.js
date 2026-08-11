function checkRegistration() {

    const studentName = document.getElementById("studentName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const course = document.getElementById("course").value;

    const feesPaid = document.getElementById("feesPaid").checked;
    const prerequisite = document.getElementById("prerequisite").checked;
    const seatsAvailable = document.getElementById("seatsAvailable").checked;
    const noClash = document.getElementById("noClash").checked;

    const result = document.getElementById("result");

    // Basic input validation
    if (studentName === "" || studentId === "" || course === "") {

        result.className = "result failure";

        result.innerHTML = `
            <h3>⚠️ Incomplete Information</h3>
            <p>Please enter the student name, student ID, and select a course.</p>
        `;

        return;
    }

    // Store failed conditions
    let reasons = [];

    if (!feesPaid) {
        reasons.push("Fees have not been paid.");
    }

    if (!prerequisite) {
        reasons.push("The required prerequisite has not been completed.");
    }

    if (!seatsAvailable) {
        reasons.push("No seats are currently available.");
    }

    if (!noClash) {
        reasons.push("There is a timetable clash with another course.");
    }

    // Registration succeeds only if ALL conditions are true
    if (feesPaid && prerequisite && seatsAvailable && noClash) {

        result.className = "result success";

        result.innerHTML = `
            <h3>✅ Registration Successful!</h3>

            <p>
                <strong>${studentName}</strong> (${studentId}) is eligible
                to register for <strong>${course}</strong>.
            </p>

            <p><strong>Reason:</strong> All registration conditions have been satisfied.</p>

            <ul>
                <li>Fees have been paid.</li>
                <li>Prerequisite has been completed.</li>
                <li>Seats are available.</li>
                <li>There is no timetable clash.</li>
            </ul>
        `;

    } else {

        result.className = "result failure";

        let reasonList = "";

        reasons.forEach(function (reason) {
            reasonList += `<li>❌ ${reason}</li>`;
        });

        result.innerHTML = `
            <h3>❌ Registration Failed</h3>

            <p>
                <strong>${studentName}</strong> (${studentId}) cannot
                register for <strong>${course}</strong>.
            </p>

            <p><strong>Reason(s):</strong></p>

            <ul>
                ${reasonList}
            </ul>

            <p>
                Registration succeeds only when all four conditions
                are satisfied.
            </p>
        `;
    }

    // Automatically scroll to result
    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}