const allDropdowns = document.querySelectorAll(".dropdown-group");
allDropdowns.forEach(element => {
  const correspondingDropdown = element.querySelector(".dropdown-button");
  correspondingDropdown?.addEventListener("click", () => {
    const rightArrow = element.querySelector(".right-arrow");
    const downArrow = element.querySelector(".down-arrow");
    const correspondingContainer = element.querySelector(".dropdown-children");
    if (rightArrow != null && downArrow != null)
    {
      if (window.getComputedStyle(rightArrow).display === "inline-block")
      {
        rightArrow.setAttribute("style", "display: none");
        downArrow.setAttribute("style", "display: inline-block");
        correspondingContainer?.setAttribute("style", "visibility: visible; height: 100%");
      }
      else
      {
        rightArrow.setAttribute("style", "display: inline-block");
        downArrow.setAttribute("style", "display: none");
        correspondingContainer?.setAttribute("style", "visibility: hidden; height: 0");
      }
    }
  });
});