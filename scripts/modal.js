const projects = [
  {
    title: "Made vehicle street legal",
    details:
      "This 1998 Ram 2500 had check engine light, cylinder 8 misfire and severe front end wear. I rewired spark plugs wiring, changed rear main seal and oil pan gaskets, replaced ball joints, tie rods and control arms. Replaced trnasmission and engine oil, instlled new wiper motor. Truck is now street legal.",
    link_text: "View full project",
    href: "",
  },
  {
    title: "Fabricated a mechanic tool using a lathe and a mill",
    details:
      "We needed to check cylinder compression pressure in a diesel engine. In order to measure the pressure, I fabricated a fuel injector port adapter operating a lathe and a milling machine, 2x4 inch round high carbon steel.",
    link_text: "View full project",
    href: "",
  },
  {
    title: "Made this website",
    details:
      "As one of the most challenging projects, I created this website to have my resume online for potential employers. I used skills I've learned during the Web design course at the University of Montana",
    link_text: "View full project",
    href: "",
  },
];

const modal = document.querySelector("#project-modal");
const modal_title = document.querySelector("#modal-title");
const modal_details = document.querySelector("#modal-details");
const modal_link = document.querySelector("#modal-link");
const modal_close = document.querySelector("#modal-close");
const card_buttons = document.querySelectorAll(".project-card");

function openModalByIndex(index) {
  const project = projects[index];
  if (!project) return;
  modal_title.textContent = project.title;
  modal_details.textContent = project.details;
  modal_link.textContent = project.link_text;
  modal_link.href = project.href;
  modal.showModal();
  document.body.style.overflow = "hidden";
}

card_buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const index = e.currentTarget.getAttribute("data-index");
    openModalByIndex(index);
  });
});

modal_close.addEventListener("click", () => modal.close());

modal.addEventListener("close", () => {
  document.body.style.overflow = "";
});
