'use strict';
document.querySelectorAll('.avatar img').forEach(img=>{const show=()=>{img.hidden=false;img.previousElementSibling.hidden=true;};img.addEventListener('load',show);if(img.complete&&img.naturalWidth)show();});

const snowContainer = document.getElementById("snow-container");

if (snowContainer) {
    for (let i = 0; i < 35; i++) {
        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = "❄";

        snow.style.left = Math.random() * 100 + "%";
        snow.style.fontSize = 8 + Math.random() * 14 + "px";
        snow.style.animationDuration = 5 + Math.random() * 10 + "s";
        snow.style.animationDelay = -Math.random() * 15 + "s";

        snowContainer.appendChild(snow);
    }
}

(() => {

    const slides = document.querySelectorAll(".workflow-slide");
    const dotsContainer = document.getElementById("wf-dots");
    const modal = document.getElementById("workflow-modal");
    const expanded = document.getElementById("workflow-expanded");

    if (!slides.length || !dotsContainer || !modal) return;

    let current = 0;

    // สร้างจุดตามจำนวนรูปภาพ
    slides.forEach((slide, index) => {
        const dot = document.createElement("button");

        dot.className = "wf-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `ดู Workflow ${index + 1}`);

        dot.addEventListener("click", () => showSlide(index));

        dotsContainer.appendChild(dot);
    });

    function showSlide(index) {

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.hidden = i !== current;
        });

        dotsContainer.querySelectorAll(".wf-dot").forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
            dot.setAttribute("aria-pressed", i === current);
        });
    }

    // เลื่อนรูปซ้ายและขวา
    document.getElementById("wf-prev").onclick = () => {
        showSlide(current - 1);
    };

    document.getElementById("wf-next").onclick = () => {
        showSlide(current + 1);
    };

    // กดรูปเพื่อเปิดหน้าต่างขยาย
    document.querySelectorAll(".workflow-image").forEach(button => {

        button.addEventListener("click", () => {

            const image = button.querySelector("img");

            expanded.src = image.src;
            expanded.alt = image.alt;
            expanded.classList.remove("zoomed");

            modal.showModal();
        });
    });

    // ขยายและย่อรูป
    function toggleZoom() {
        expanded.classList.toggle("zoomed");
    }

    document.getElementById("workflow-zoom").onclick = toggleZoom;
    expanded.onclick = toggleZoom;

    // ปิดหน้าต่าง
    document.getElementById("workflow-close").onclick = () => {
        modal.close();
    };

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.close();
        }
    });

    showSlide(0);

})();