function sendEmail() {
    const templateParams = {
        email: document.querySelector("#email").value,
    };

    emailjs.send("service_9we5jaq", "template_u05vo9g", templateParams)
      .then(() => alert("Email sent successfully!"))
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("Failed to send email. Please try again later.");
      });
}