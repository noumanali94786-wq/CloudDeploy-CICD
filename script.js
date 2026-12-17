const byId = id => document.getElementById(id);

byId("check").addEventListener("click", () => {
  byId("versionMessage").textContent =
    "Current application version: " + byId("version").textContent;
});

byId("year").textContent = new Date().getFullYear();

if (location.hostname.endsWith(".vercel.app")) {
  byId("status").textContent = "● System Online";
  byId("state").textContent = "● Successfully Deployed";
}
