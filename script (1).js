// Online Blood Bank - basic JavaScript

// 1. Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// 2. Highlight the link of the page that is currently open
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#nav a").forEach(function (link) {
  if (link.getAttribute("href") === current) link.classList.add("active");
});

// 3. Blood compatibility checker (used on index.html)
const compatibility = {
  "A+":  { give: "A+, AB+",                receive: "A+, A-, O+, O-" },
  "A-":  { give: "A+, A-, AB+, AB-",       receive: "A-, O-" },
  "B+":  { give: "B+, AB+",                receive: "B+, B-, O+, O-" },
  "B-":  { give: "B+, B-, AB+, AB-",       receive: "B-, O-" },
  "AB+": { give: "AB+",                    receive: "All blood groups" },
  "AB-": { give: "AB+, AB-",               receive: "A-, B-, AB-, O-" },
  "O+":  { give: "O+, A+, B+, AB+",        receive: "O+, O-" },
  "O-":  { give: "All blood groups",       receive: "O- only" }
};

const checkBtn = document.getElementById("check-btn");
if (checkBtn) {
  checkBtn.addEventListener("click", function () {
    const group = document.getElementById("group-select").value;
    const out = document.getElementById("result");
    if (!group) { out.textContent = "Please select a blood group."; return; }
    out.innerHTML = group + " can donate to: " + compatibility[group].give +
                    "<br>" + group + " can receive from: " + compatibility[group].receive;
  });
}
