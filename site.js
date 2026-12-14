const root = document.documentElement
const theme = document.querySelector("[data-theme-button]")
const menu = document.querySelector("[data-menu-button]")
const navigation = document.querySelector("[data-site-navigation]")
const compact = matchMedia("(max-width: 959px)")
const contents = document.querySelector(".document details")

function updateTheme() {
  const dark = root.classList.contains("dark")
  theme.setAttribute("aria-pressed", String(dark))
  theme.title = dark ? "Switch to light mode" : "Switch to dark mode"
}

theme.addEventListener("click", () => {
  const dark = root.classList.toggle("dark")
  updateTheme()
  try {
    localStorage.setItem("aamar-mess-theme", dark ? "dark" : "light")
  } catch {
    // Browsers with storage disabled keep the choice for this page only.
  }
})
updateTheme()

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open))
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation")
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"))
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener("focusin", event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false)
})

function adaptLayout() {
  setMenu(false)
  if (contents) contents.open = !compact.matches
}
compact.addEventListener("change", adaptLayout)
adaptLayout()
root.classList.add("interactive")
