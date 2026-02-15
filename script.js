let buttons = document.querySelectorAll(".color-btn");

buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        let color = btn.getAttribute("data-color");
        document.body.style.backgroundColor = color;
    });
});
