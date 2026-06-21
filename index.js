document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("contactModal");
    const openButton = document.getElementById("openContact");
    const closeButton = document.querySelector(".close-btn");


    openButton.addEventListener("click", () => {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });


    closeButton.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    });


    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
});


// ----FETCH WEATHER----





