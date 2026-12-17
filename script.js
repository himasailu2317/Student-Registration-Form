const dob = document.getElementById("dob");
const age = document.getElementById("age");

dob.max = new Date().toISOString().split("T")[0];

dob.addEventListener("change", function () {
    if (!this.value) {
        age.value = "";
        return;
    }

    const birthDate = new Date(this.value);
    const today = new Date();

    let calculatedAge =
        today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
        today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
         today.getDate() < birthDate.getDate())
    ) {
        calculatedAge--;
    }

    age.value = calculatedAge >= 0 ? calculatedAge : "";
});

document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Registration submitted successfully!");

        this.reset();
        age.value = "";
    });

document.getElementById("registrationForm")
    .addEventListener("reset", function() {
        age.value = "";
    });