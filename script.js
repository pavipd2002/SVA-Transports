document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.querySelector("input[type='text']").value;
    let phone = document.querySelector("input[type='tel']").value;
    let location = document.querySelector("input[type='address']").value;
    let message = document.querySelector("textarea").value;

    let whatsappNumber = "917397472610";

    let whatsappMessage =
        "New Enquiry%0A" +
        "Name: " + name + "%0A" +
        "Phone: " + phone + "%0A" +
        "Site Location: " + location + "%0A" +
        "Requirements: " + message;

    window.open("https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage, "_blank");
});