// Get HTML Elements

const visitorName = document.getElementById("visitorName");
const submitName = document.getElementById("submitName");
const nameError = document.getElementById("nameError");


// Submit Visitor Name

submitName.addEventListener("click", function () {

    const name = visitorName.value.trim();

    // Check empty name

    if (name === "") {
        nameError.innerText = "தயவுசெய்து உன் பெயரை உள்ளிடு!";
        visitorName.focus();
        return;
    }

    // Save name temporarily

    sessionStorage.setItem("visitorName", name);

    // Go to Result Page

    window.location.href = "result.html";

});


// Press Enter to Continue

visitorName.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        submitName.click();
    }

});