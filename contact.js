
    // Put your WhatsApp number here: country code + number, no + or spaces.
    // Example: 233241234567
    const WHATSAPP_NUMBER = "2330530960740";

    document.getElementById("year").textContent = new Date().getFullYear();

    document.getElementById("contact-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      const text =
        "Hello Adane Chemist, my name is " + name +
        (phone ? " (" + phone + ")" : "") + ".\n" + message;

      window.open(
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text),
        "_blank"
      );
    });