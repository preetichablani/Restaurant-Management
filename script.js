window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1100);
});


const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});


const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});


const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");

function showPage() {
  let pageName = window.location.hash.replace("#", "");

  if (!pageName) {
    pageName = "home";
  }

  const selectedPage = document.getElementById(pageName);

  if (!selectedPage || !selectedPage.classList.contains("page")) {
    pageName = "home";
  }

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageName).classList.add("active");

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + pageName
    );
  });

  navigation.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  setTimeout(() => {
    observeRevealElements();
  }, 100);
}

window.addEventListener("hashchange", showPage);
showPage();


const heroSlides = [
  {
    title: "A taste worth<br><em>remembering.</em>",
    description: "Beautifully prepared food, bold flavours and moments that deserve to be enjoyed.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=2000&q=90"
  },
  {
    title: "Made fresh.<br><em>Made with love.</em>",
    description: "From delicious starters to unforgettable mains, discover your next favourite.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=2000&q=90"
  },
  {
    title: "Good food.<br><em>Better moments.</em>",
    description: "Bring your favourite people together around a table full of flavour.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=90"
  }
];

let currentSlide = 0;

const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const heroImage = document.getElementById("heroImage");
const slideNumber = document.getElementById("slideNumber");
const counterProgress = document.getElementById("counterProgress");

function changeSlide() {
  currentSlide = (currentSlide + 1) % heroSlides.length;

  const slide = heroSlides[currentSlide];

  heroTitle.style.opacity = "0";
  heroDescription.style.opacity = "0";
  heroImage.style.opacity = "0.4";

  setTimeout(() => {
    heroTitle.innerHTML = slide.title;
    heroDescription.textContent = slide.description;
    heroImage.style.backgroundImage = `url("${slide.image}")`;

    slideNumber.textContent = "0" + (currentSlide + 1);
    counterProgress.style.width = ((currentSlide + 1) / 3 * 100) + "%";

    heroTitle.style.opacity = "1";
    heroDescription.style.opacity = "1";
    heroImage.style.opacity = "1";
  }, 350);
}

setInterval(changeSlide, 5500);


const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    menuCards.forEach(card => {
      const category = card.dataset.category;

      if (selectedCategory === "all" || category === selectedCategory) {
        card.classList.remove("hide-card");
      } else {
        card.classList.add("hide-card");
      }
    });

    setTimeout(observeRevealElements, 100);
  });
});


let revealObserver;

function observeRevealElements() {
  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".page.active .reveal:not(.visible)").forEach(element => {
    if (!element.classList.contains("hide-card")) {
      revealObserver.observe(element);
    }
  });
}

observeRevealElements();
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

// Change this to your actual restaurant email address.
// Example: const businessEmail = "hello@example.com";
const businessEmail = "";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please complete the required fields.";
    return;
  }

  if (!businessEmail) {
    formNote.textContent =
      "Your form is ready. Add your restaurant email in script.js to receive enquiries.";
    return;
  }

  const mailSubject = encodeURIComponent(subject || "Website enquiry");
  const mailBody = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\n\nMessage:\n" + message
  );

  window.location.href =
    `mailto:${businessEmail}?subject=${mailSubject}&body=${mailBody}`;
});

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.background =
      "linear-gradient(135deg, #29231b, #4b3925)";
    img.style.minHeight = "150px";
    img.alt = "Food image unavailable";
  });
});