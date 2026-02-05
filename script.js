const body = document.querySelector('body'),
    btn = document.querySelector(".btn");

btn.addEventListener("click", 
    () => {
    body.classList.toggle("dark")
    if (btn.innerHTML == "LIGHT") {
        btn.innerHTML = "DARK"
    }
    else if (btn.innerHTML == "DARK") {
        btn.innerHTML = "LIGHT"
    }
})