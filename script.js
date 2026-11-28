/* Website behaviour and content display. Most text is edited in data.js, not here. */
(function () {
  "use strict";

  const data = window.portfolioData;
  if (!data) {
    console.error("Portfolio content was not found. Check that data.js is in the project folder.");
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  // Main introduction and contact details
  $("#heroIntro").textContent = data.heroIntro;
  $("#aboutText").textContent = data.about;
  $("#heroEmail").href = `mailto:${data.email}`;
  $("#contactEmail").href = `mailto:${data.email}`;
  $("#year").textContent = new Date().getFullYear();

  // Research interests
  const focusList = $("#focusList");
  data.interests.forEach((interest, index) => {
    const row = make("div", "focus-row");
    row.append(make("span", "focus-index", String(index + 1).padStart(2, "0")));
    row.append(make("span", "focus-name", interest));
    row.append(make("span", "focus-arrow", "↗"));
    focusList.append(row);
  });

  // Experience timeline
  const experienceList = $("#experienceList");
  data.experience.forEach((job, index) => {
    const article = make("article", "timeline-item reveal");
    const marker = make("div", "timeline-marker", String(index + 1).padStart(2, "0"));
    const body = make("div", "timeline-body");
    const top = make("div", "timeline-top");
    top.append(make("span", "timeline-type", job.type));
    top.append(make("span", "timeline-date", job.dates));
    body.append(top);
    body.append(make("h3", "", job.role));
    body.append(make("p", "timeline-org", `${job.organization} · ${job.place}`));
    const points = make("ul", "timeline-points");
    job.points.forEach((point) => points.append(make("li", "", point)));
    body.append(points);
    article.append(marker, body);
    experienceList.append(article);
  });

  // Research cards
  const researchGrid = $("#researchGrid");
  data.research.forEach((project) => {
    const card = make("article", "research-card reveal");
    const cardTop = make("div", "research-card-top");
    cardTop.append(make("span", "research-number", project.number));
    cardTop.append(make("span", "research-category", project.category));
    card.append(cardTop);
    card.append(make("h3", "", project.title));
    card.append(make("p", "research-description", project.description));
    const tags = make("div", "tag-list");
    project.tags.forEach((tag) => tags.append(make("span", "tag", tag)));
    card.append(tags);
    researchGrid.append(card);
  });

  // Skills groups
  const skillsGrid = $("#skillsGrid");
  data.skills.forEach((group, index) => {
    const card = make("article", "skill-card reveal");
    card.append(make("span", "skill-index", `0${index + 1}`));
    card.append(make("h3", "", group.title));
    const tags = make("div", "skill-tags");
    group.items.forEach((item) => tags.append(make("span", "skill-tag", item)));
    card.append(tags);
    skillsGrid.append(card);
  });

  // Education
  const educationList = $("#educationList");
  data.education.forEach((item) => {
    const row = make("article", "education-item reveal");
    const info = make("div", "education-info");
    info.append(make("h4", "", item.degree));
    info.append(make("p", "education-institution", `${item.institution} · ${item.place}`));
    info.append(make("p", "education-thesis", `Thesis: ${item.thesis}`));
    row.append(info);
    const aside = make("div", "education-aside");
    aside.append(make("span", "education-date", item.dates));
    aside.append(make("strong", "education-grade", item.grade));
    row.append(aside);
    educationList.append(row);
  });

  // Publication
  const publicationList = $("#publicationList");
  data.publications.forEach((item, index) => {
    const article = make("article", "publication-item");
    article.append(make("span", "publication-year", item.year));
    article.append(make("h3", "", item.title));
    article.append(make("p", "publication-authors", item.authors));
    article.append(make("p", "publication-source", item.source));
    publicationList.append(article);
  });

  // Awards and language scores
  const awardsList = $("#awardsList");
  data.awards.forEach((item) => {
    const row = make("div", "simple-list-item");
    row.append(make("strong", "", item.title));
    row.append(make("span", "", item.detail));
    awardsList.append(row);
  });
  $("#languagesText").textContent = data.languages;
  $("#ieltsText").textContent = data.ielts;
  const leadershipList = $("#leadershipList");
  data.leadership.forEach((item) => {
    leadershipList.append(make("p", "leadership-item", item));
  });

  // Social links appear only after you add their URLs in data.js.
  const socialLinks = $("#socialLinks");
  const profiles = [
    ["LinkedIn", data.links.linkedin],
    ["Google Scholar", data.links.googleScholar],
    ["GitHub", data.links.github]
  ];
  profiles.forEach(([label, url]) => {
    if (!url) return;
    const link = make("a", "", `${label} ↗`);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    socialLinks.append(link);
  });

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Light / dark theme toggle (preference is kept in this browser only).
  const themeToggle = $("#themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") document.body.classList.add("dark-theme");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  });

  // Subtle reveal effect as sections enter the screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
