const destinations = [
  { name: "Ella", category: "hill", experience: "Train Journeys", tag: "Hills & Nature", image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80", desc: "Famous for the Nine Arch Bridge, Little Adam's Peak, misty tea estates, and scenic train rides." },
  { name: "Sigiriya", category: "culture", experience: "Cultural Experiences", tag: "Heritage", image: "https://images.unsplash.com/photo-1586613835341-78c143aef52c?auto=format&fit=crop&w=800&q=80", desc: "An iconic ancient rock fortress rising dramatically above lush jungles with panoramic views." },
  { name: "Kandy", category: "culture", experience: "Cultural Experiences", tag: "Heritage", image: "https://images.unsplash.com/photo-1575986767340-5d17ae767ab0?auto=format&fit=crop&w=800&q=80", desc: "The cultural capital home to the sacred Temple of the Tooth Relic and serene Kandy Lake." },
  { name: "Galle Fort", category: "culture", experience: "Cultural Experiences", tag: "Heritage", image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?auto=format&fit=crop&w=800&q=80", desc: "A charming UNESCO World Heritage Dutch fort with cobbled streets, boutiques, and ocean views." },
  { name: "Mirissa", category: "beach", experience: "Beach Adventures", tag: "Beaches", image: "https://images.unsplash.com/photo-1578530332818-6ba472e67b9f?auto=format&fit=crop&w=800&q=80", desc: "A tropical beach paradise known for Coconut Tree Hill, whale watching, and laid-back sunsets." },
  { name: "Nuwara Eliya", category: "hill", experience: "Waterfall Exploring", tag: "Hills & Nature", image: "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=800&q=80", desc: "Known as 'Little England' with cool mountain air, colonial bungalows, and rolling tea plantations." },
  { name: "Yala National Park", category: "wildlife", experience: "Wildlife Safaris", tag: "Wildlife", image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=800&q=80", desc: "Sri Lanka's premier wildlife sanctuary famous for leopards, elephants, and rich biodiversity." },
  { name: "Arugam Bay", category: "beach", experience: "Surfing", tag: "Beaches", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", desc: "A world-renowned east coast surfing destination with golden sands and relaxed coastal vibes." },
  { name: "Anuradhapura", category: "culture", experience: "Cultural Experiences", tag: "Heritage", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80", desc: "An ancient sacred city filled with towering stupas, monastic ruins, and the Sri Maha Bodhi tree." },
  { name: "Trincomalee", category: "beach", experience: "Beach Adventures", tag: "Beaches", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80", desc: "Crystal-clear waters, Pigeon Island snorkeling, and the cliffside Koneswaram Temple." }
];

const destinationsGrid = document.getElementById("destinationsGrid");
const noResultsMsg = document.getElementById("noResultsMsg");

function renderDestinations(list) {
  destinationsGrid.innerHTML = "";
  if (list.length === 0) {
    noResultsMsg.classList.remove("hidden");
    return;
  }
  noResultsMsg.classList.add("hidden");
  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "dest-card";
    card.innerHTML = `
      <div class="dest-img">
        <img src="${item.image}" alt="${item.name}, Sri Lanka" loading="lazy" />
        <span class="dest-tag">${item.tag}</span>
      </div>
      <div class="dest-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <button class="btn btn-primary explore-dest-btn" data-dest="${item.name}">Explore ${item.name}</button>
      </div>
    `;
    destinationsGrid.appendChild(card);
  });
  document.querySelectorAll(".explore-dest-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("destination").value = btn.dataset.dest;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });
}

renderDestinations(destinations);

const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    renderDestinations(filter === "all" ? destinations : destinations.filter((d) => d.category === filter));
  });
});

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const exp = document.getElementById("experienceSelect").value;
  const filtered = destinations.filter((d) => {
    const matchesText = d.name.toLowerCase().includes(query) || d.desc.toLowerCase().includes(query);
    const matchesExp = exp === "all" || d.experience === exp;
    return matchesText && matchesExp;
  });
  renderDestinations(filtered);
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
});

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 50));
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const modal = document.getElementById("packageModal");
const closeModal = document.getElementById("closeModal");
document.querySelectorAll(".view-details-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = btn.dataset.pkg;
    document.getElementById("modalDuration").textContent = btn.dataset.duration;
    document.getElementById("modalPrice").textContent = btn.dataset.price + " (Sample)";
    document.getElementById("modalDesc").textContent = btn.dataset.desc;
    modal.classList.remove("hidden");
  });
});
closeModal.addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("modalBookBtn").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

document.querySelectorAll(".book-pkg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("destination").value = btn.dataset.dest;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const destination = document.getElementById("destination").value;
  const travelDate = document.getElementById("travelDate").value;
  const travelers = parseInt(document.getElementById("travelers").value, 10);
  if (!fullName || !email || !phone || !destination || !travelDate || !travelers) {
    formFeedback.textContent = "Please fill in all required fields marked with *.";
    formFeedback.className = "form-feedback error";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
  }
  if (travelers < 1) {
    formFeedback.textContent = "Number of travelers must be at least 1.";
    formFeedback.className = "form-feedback error";
    return;
  }
  formFeedback.textContent = `Thank you, ${fullName}! Your booking inquiry for ${destination} (${travelers} traveler(s)) has been submitted.`;
  formFeedback.className = "form-feedback success";
  bookingForm.reset();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
