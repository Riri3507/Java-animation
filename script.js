// PART 2: JavaScript Functions — Parameters, Returns & Scope
function triggerBoxAnimation(type) {
    let box = document.getElementById("animate-box");
    box.className = ""; // reset previous animation

    // Local variable (scoped inside function)
    let animationClass = getAnimationClass(type);

    // Apply animation
    if (animationClass) {
        box.classList.add(animationClass);
    }
}

// Returns a CSS class name based on parameter
function getAnimationClass(type) {
    if (type === "slide") return "slide";
    if (type === "fade") return "fade";
    return null;
}

// PART 3: Combining CSS + JS — Modal Popup
let modal = document.getElementById("modal");
let showBtn = document.getElementById("showModalBtn");
let closeBtn = document.getElementById("closeModal");

showBtn.onclick = function() {
    modal.style.display = "block";
}

closeBtn.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
