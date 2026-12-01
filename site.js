"use strict";

// Show or hide the goals section without reloading the page.
const goalsToggle = document.querySelector("#goals-toggle");
if (goalsToggle) {
  const goalsDetails = document.querySelector("#goals-details");

  goalsToggle.addEventListener("click", () => {
    const isOpen = goalsToggle.getAttribute("aria-expanded") === "true";
    goalsToggle.setAttribute("aria-expanded", String(!isOpen));
    goalsToggle.textContent = isOpen ? "Show my goals" : "Hide my goals";
    goalsDetails.hidden = isOpen;
  });
}

// Change the preview's content and CSS class in real time as the user types.
const previewName = document.querySelector("#preview-name");
const stylePreview = document.querySelector("#style-preview");
if (previewName && stylePreview) {
  previewName.addEventListener("input", () => {
    const name = previewName.value.trim();
    stylePreview.classList.toggle("is-active", name.length > 0);
    stylePreview.textContent = name
      ? `Welcome, ${name}! Your preview is active.`
      : "Start typing to highlight this message.";
  });
}

// Add learning topics to the page and give every item a remove button.
const learningForm = document.querySelector("#learning-form");
if (learningForm) {
  const learningInput = document.querySelector("#learning-item");
  const learningList = document.querySelector("#learning-list");
  const learningStatus = document.querySelector("#learning-status");

  learningForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const topic = learningInput.value.trim();

    if (!topic) {
      learningStatus.textContent = "Enter a topic before adding it.";
      learningInput.focus();
      return;
    }

    const listItem = document.createElement("li");
    const topicText = document.createElement("span");
    const removeButton = document.createElement("button");

    topicText.textContent = topic;
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${topic}`);

    removeButton.addEventListener("click", () => {
      listItem.remove();
      learningStatus.textContent = `${topic} was removed.`;
      learningInput.focus();
    });

    listItem.appendChild(topicText);
    listItem.appendChild(removeButton);
    learningList.appendChild(listItem);

    learningStatus.textContent = `${topic} was added.`;
    learningInput.value = "";
    learningInput.focus();
  });
}

// Load a live profile card from the GitHub public API.
const githubProfile = document.querySelector("#github-profile");
if (githubProfile) {
  fetch("https://api.github.com/users/joantresswarner")
    .then((response) => {
      if (!response.ok) {
        throw new Error("GitHub profile request failed.");
      }
      return response.json();
    })
    .then((profile) => {
      const card = document.createElement("div");
      card.className = "github-profile-card";

      const avatar = document.createElement("img");
      avatar.className = "github-avatar";
      avatar.src = profile.avatar_url;
      avatar.alt = "";

      const details = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = profile.name || profile.login;

      const stats = document.createElement("p");
      stats.className = "github-stats";
      stats.textContent = `${profile.public_repos} public repositories · ${profile.followers} followers`;

      const link = document.createElement("a");
      link.href = profile.html_url;
      link.textContent = "View my GitHub profile";
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      details.append(heading, stats, link);
      card.append(avatar, details);
      githubProfile.replaceChildren(card);
    })
    .catch(() => {
      const error = document.createElement("p");
      error.className = "github-error";
      error.textContent = "The GitHub profile could not be loaded. Please try again later.";
      githubProfile.replaceChildren(error);
    });
}
