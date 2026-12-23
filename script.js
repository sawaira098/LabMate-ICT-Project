// LabMate interactions: mobile navigation, FAQ accordion, lab search and form validation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// Open one FAQ answer at a time.
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq");
    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq").forEach((faq) => {
      faq.classList.remove("open");
      faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      faq.querySelector(".faq-question span").textContent = "+";
    });
    if (willOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
});

// Filter the sample lab cards as the user types.
const searchInput = document.querySelector("#labSearch");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;
    document.querySelectorAll(".lab-card").forEach((card) => {
      const matches = card.textContent.toLowerCase().includes(term);
      card.classList.toggle("hidden", !matches);
      if (matches) visibleCount++;
    });
    document.querySelector("#noResults").classList.toggle("hidden", visibleCount !== 0);
  });
}

// Validate the support form locally. No information is transmitted or stored.
const supportForm = document.querySelector("#supportForm");
if (supportForm) {
  supportForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#studentName").value.trim();
    const email = document.querySelector("#studentEmail").value.trim();
    const lab = document.querySelector("#labChoice").value;
    const issue = document.querySelector("#issueType").value;
    const details = document.querySelector("#issueDetails").value.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const errors = {
      nameError: name.length >= 2 ? "" : "Please enter at least 2 characters.",
      emailError: emailIsValid ? "" : "Please enter a valid email address.",
      labError: lab ? "" : "Please choose a lab.",
      issueError: issue ? "" : "Please choose an issue type.",
      detailsError: details.length >= 10 ? "" : "Please add at least 10 characters."
    };
    Object.entries(errors).forEach(([id, message]) => {
      document.querySelector("#" + id).textContent = message;
    });
    const isValid = Object.values(errors).every((message) => message === "");
    document.querySelector("#formMessage").textContent = isValid
      ? "Your form looks complete. This is a demo only; nothing has been sent."
      : "Please review the highlighted fields and try again.";
  });
}

// =================================
// LABMATE - JAVASCRIPT FUNCTIONALITY
// =================================

// 1. Mobile Navigation
const menuButton = document.querySelector('.menu-btn');
const navigation = document.querySelector('.links');

if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
        navigation.classList.toggle('open');

        const isOpen = navigation.classList.contains('open');
        menuButton.setAttribute('aria-expanded', isOpen);
    });
}

// 2. Laboratory Search
const searchBox = document.querySelector('#siteSearch');

if (searchBox) {
    const labCards = document.querySelectorAll('[data-search-item]');
    const emptyMessage = document.querySelector('.empty');

    searchBox.addEventListener('input', function () {
        const searchValue = searchBox.value.toLowerCase().trim();
        let visibleCount = 0;

        labCards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchValue)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (emptyMessage) {
            emptyMessage.style.display =
                visibleCount === 0 ? 'block' : 'none';
        }
    });
}

// 3. Support Form Validation
const supportForm = document.querySelector('#supportForm');

if (supportForm) {
    supportForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (supportForm.checkValidity()) {
            const message = document.querySelector('#formNotice');

            if (message) {
                message.style.display = 'block';
                message.textContent =
                    'Thank you! Your message has been recorded in this demo.';
            }

            supportForm.reset();
        } else {
            supportForm.reportValidity();
        }
    });
}

// 4. Automatic Copyright Year
const yearElements = document.querySelectorAll('[data-year]');

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

console.log('LabMate JavaScript loaded successfully!');

