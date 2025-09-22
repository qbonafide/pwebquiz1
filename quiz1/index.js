const toggleBtn = document.getElementById("button");
const body = document.querySelector("body");
const changewhitetext = document.getElementsByClassName("switch");
const changewhiteicons = document.getElementsByClassName("switch2");

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    

    if (body.classList.contains("dark")) {
        toggleBtn.textContent = "Light Mode";
        for (let el of changewhitetext) {
            el.classList.remove("text-gray-600");
            el.classList.add("text-white");
        }
        for (let el of changewhiteicons) {
            el.classList.add("dark");
        }
    } else {
        toggleBtn.textContent = "Dark Mode";
        for (let el of changewhitetext) {
            el.classList.remove("text-white");
            el.classList.add("text-gray-600");
        }
        for (let el of changewhiteicons) {
            el.classList.remove("dark");
        }
    }
});

