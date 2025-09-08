class Accordion {
  constructor() {
    this.accordions = document.querySelectorAll(".accordion-header");
    this.contents = document.querySelectorAll(".content");
    this.icons = document.querySelectorAll(".icon");

    this.accordions.forEach((accordion) => {
      accordion.addEventListener("click", (e) => this.handleClick(e));
    });
  }

  handleClick(e) {
    const clicked = e.target.closest(".accordion-header");
    if (!clicked) return;

    // hide all contents
    this.contents.forEach((content) => {
      content.classList.add("hidden");
    });

    //show clicked content
    clicked.closest("div").querySelector(".content").classList.remove("hidden");

    // Reset all icons to plus
    this.icons.forEach((icon) => {
      icon.src = "/assets/images/icon-plus.svg";
    });

    //set clicked icon to minus
    const icon = clicked.querySelector(".icon");
    if (icon) icon.src = "/assets/images/icon-minus.svg";
  }
}

new Accordion();
