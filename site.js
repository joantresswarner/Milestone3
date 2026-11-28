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
