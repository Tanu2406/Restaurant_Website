 
    const form = document.getElementById("reservationForm");
    const successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      successMessage.style.display = "block";
      form.reset();
    });