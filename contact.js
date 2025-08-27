 document.getElementById("contactForm").addEventListener("submit", function(event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const comments = document.getElementById("comments").value.trim();

      if (name && email && comments) {
        alert("Thank you, " + name + "! Your message has been submitted.");
        document.getElementById("contactForm").reset();
      } else {
        alert("Please fill in all fields.");
      }
    });