 const sections = document.querySelectorAll(".hero-section");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const content = entry.target.querySelector(
              ".link-container-animation"
            );
            if (entry.isIntersecting) {
              content.classList.add("show"); 
            } else {
              content.classList.remove("show");  out
            }
          });
        },
        { threshold: 0.4 }
      );

      sections.forEach((section) => {
        observer.observe(section);
      });

      function showMenuBar() {
        const menuBar = document.querySelector(".sidebar");
        menuBar.style.display = "flex";
      }

      function hideMenuBar() {
        const menuBar = document.querySelector(".sidebar");
        menuBar.style.display = "none";
      }