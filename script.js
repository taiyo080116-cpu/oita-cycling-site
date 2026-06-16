// SNSのURLを変更するときは、下の各URLを書き換えてください。
const socialUrls = {
  OpenChat: "https://line.me/ti/g2/3EhOoIH_jyStNp5VacTR2-eHXQgf_KRUQt77dQ?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  Instagram: "https://www.instagram.com/oita.university_cyclingclub?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  X: "https://x.com/bundaibicycle",
};

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const socialLinks = document.querySelectorAll("[data-link-name]");

socialLinks.forEach((link) => {
  const url = socialUrls[link.dataset.linkName];

  if (url) {
    link.href = url;
  }
});

function closeMenu() {
  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
  document.body.classList.remove("is-menu-open");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
    document.body.classList.toggle("is-menu-open", !isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}
