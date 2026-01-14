/* ===============================
   MAIN JAVASCRIPT – CHURCH WEBSITE
   =============================== */

document.addEventListener("DOMContentLoaded", () => {

  /* -----------------------------
     MOBILE NAV TOGGLE
  ------------------------------ */
  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuBtn.classList.toggle("open");
    });
  }

  /* -----------------------------
     SMOOTH SCROLL
  ------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* -----------------------------
     AOS INITIALIZATION
  ------------------------------ */
  if (window.AOS) {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out"
    });
  }

  /* -----------------------------
     IMAGE GALLERY MODAL
  ------------------------------ */
  const galleryImages = document.querySelectorAll(".gallery img");
  const modal = document.createElement("div");

  modal.className = "img-modal";
  modal.innerHTML = `
    <span class="close">&times;</span>
    <img class="modal-img" />
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector(".modal-img");
  const closeBtn = modal.querySelector(".close");

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "flex";
      modalImg.src = img.src;
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  /* -----------------------------
     SERMONS MEDIA SWITCH
  ------------------------------ */
  const sermonBtns = document.querySelectorAll(".sermon-btn");
  const sermonFrame = document.querySelector("#sermon-frame");

  sermonBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      sermonFrame.src = btn.dataset.src;
    });
  });

  /* -----------------------------
     LIVE STREAM STATUS
  ------------------------------ */
  const liveIndicator = document.querySelector(".live-indicator");

  if (liveIndicator) {
    const isLive = liveIndicator.dataset.live === "true";

    if (isLive) {
      liveIndicator.innerHTML = "🔴 LIVE NOW";
      liveIndicator.classList.add("on-air");
    } else {
      liveIndicator.innerHTML = "⚪ Offline";
    }
  }

  /* -----------------------------
     CONTACT FORM VALIDATION
  ------------------------------ */
  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = contactForm.querySelector("input[name='name']").value.trim();
      const email = contactForm.querySelector("input[name='email']").value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      if (!name || !email || !message) {
        alert("Please fill all required fields.");
        return;
      }

      alert("Thank you! Your message has been sent.");
      contactForm.reset();
    });
  }

  /* -----------------------------
     FOOTER YEAR AUTO UPDATE
  ------------------------------ */
  const yearSpan = document.querySelector("#year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});
