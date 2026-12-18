// ROSE VALE STUDIO COMMUNITY SYSTEM

document.addEventListener("DOMContentLoaded", function () {

  // FOOTER YEAR

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // NAVIGATION DROPDOWN

  const dropdown = document.querySelector(".dropdown");
  const button = document.querySelector(".dropbtn");
  const menu = document.querySelector(".dropdown-content");

  if (dropdown && button && menu) {

    button.addEventListener("click", function () {
      const open = menu.classList.toggle("show");
      button.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target)) {
        menu.classList.remove("show");
        button.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        menu.classList.remove("show");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });

  }


  // STORAGE HELPERS

  function getData(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  }

  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }


  // GUEST BOARD

  const guestForm = document.getElementById("guest-form");
  const guestMessages = document.getElementById("guest-messages");

  function displayMessages() {

    if (!guestMessages) return;

    const messages = getData("roseValeGuestBoard");

    guestMessages.replaceChildren();

    if (messages.length === 0) {
      guestMessages.textContent = "No messages yet. Be the first to leave one!";
      return;
    }

    messages.slice().reverse().forEach(function (message) {

      const card = document.createElement("article");
      card.className = "card";

      const name = document.createElement("h3");
      name.textContent = message.name;

      const text = document.createElement("p");
      text.textContent = message.message;

      const date = document.createElement("small");
      date.textContent = message.date;

      card.append(name, text, date);
      guestMessages.appendChild(card);

    });

  }

  if (guestForm) {

    guestForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const messages = getData("roseValeGuestBoard");

      messages.push({
        name: document.getElementById("guest-name").value.trim(),
        message: document.getElementById("guest-message").value.trim(),
        date: new Date().toLocaleDateString()
      });

      saveData("roseValeGuestBoard", messages);

      guestForm.reset();
      displayMessages();

    });

    displayMessages();

  }


  // PRODUCT REVIEWS

  const reviewForm = document.getElementById("review-form");
  const reviewList = document.getElementById("review-list");

  function displayReviews() {

    if (!reviewList) return;

    const reviews = getData("roseValeReviews");

    reviewList.replaceChildren();

    if (reviews.length === 0) {
      reviewList.textContent = "No reviews yet.";
      return;
    }

    reviews.slice().reverse().forEach(function (review) {

      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = review.product;

      const name = document.createElement("p");
      name.textContent = "By " + review.name;

      const rating = document.createElement("p");
      rating.textContent = "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

      const message = document.createElement("p");
      message.textContent = review.message;

      const date = document.createElement("small");
      date.textContent = review.date;

      card.append(title, name, rating, message, date);
      reviewList.appendChild(card);

    });

  }

  if (reviewForm) {

    reviewForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const reviews = getData("roseValeReviews");

      reviews.push({
        name: document.getElementById("review-name").value.trim(),
        product: document.getElementById("review-product").value,
        rating: Number(document.getElementById("review-rating").value),
        message: document.getElementById("review-message").value.trim(),
        date: new Date().toLocaleDateString()
      });

      saveData("roseValeReviews", reviews);

      reviewForm.reset();
      displayReviews();

    });

    displayReviews();

  }


  // VOTING SYSTEM

  const voteForm = document.getElementById("vote-form");
  const voteResults = document.getElementById("vote-results");

  const voteOptions = [
    "Sticker Sheets",
    "Acrylic Keychains",
    "Character Standees",
    "Collectible Boxes"
  ];

  function displayVotes() {

    if (!voteResults) return;

    const votes = getData("roseValeVotes");

    const total = votes.length;

    voteResults.replaceChildren();

    voteOptions.forEach(function (option) {

      const count = votes.filter(function (vote) {
        return vote === option;
      }).length;

      const percentage = total
        ? Math.round((count / total) * 100)
        : 0;

      const wrapper = document.createElement("div");
      wrapper.className = "development-item";

      const title = document.createElement("h3");
      title.textContent = option;

      const countText = document.createElement("p");
      countText.textContent = count + " votes (" + percentage + "%)";

      const progress = document.createElement("progress");
      progress.max = 100;
      progress.value = percentage;
      progress.setAttribute("aria-label", option + " vote percentage");

      wrapper.append(title, countText, progress);
      voteResults.appendChild(wrapper);

    });

    const totalText = document.createElement("p");
    totalText.textContent = "Total votes: " + total;

    voteResults.appendChild(totalText);

  }

  if (voteForm) {

    voteForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (localStorage.getItem("roseValeHasVoted") === "true") {
        alert("You have already voted on this poll.");
        return;
      }

      const selected = document.querySelector(
        'input[name="vote"]:checked'
      );

      if (!selected) return;

      const votes = getData("roseValeVotes");

      votes.push(selected.value);

      saveData("roseValeVotes", votes);
      localStorage.setItem("roseValeHasVoted", "true");

      voteForm.reset();
      displayVotes();

      alert("Your vote has been recorded!");

    });

    displayVotes();

    if (localStorage.getItem("roseValeHasVoted") === "true") {
      const button = voteForm.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Vote Submitted";
    }

  }

})