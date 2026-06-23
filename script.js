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


    // ----------WEATHER---------- 
    const widget = document.getElementById('weatherWidget');
    const icon = document.getElementById('weatherIcon');
    const temp = document.getElementById('weatherTemp');
    const city = document.getElementById('weatherCity');

    widget.classList.add('loading');

    if (!navigator.geolocation) {
        widget.classList.add('error');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const apiKey = '2e9597cf8f66204efc94ce1f3bfd5b27';

            fetch('https://api.openweathermap.org/data/2.5/weather?lat=' + lat + '&lon=' + lon + '&appid=' + apiKey + '&units=metric')
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    const weatherCode = data.weather[0].icon;
                    const celsius = Math.round(data.main.temp);
                    icon.src = 'https://openweathermap.org/img/wn/' + weatherCode + '@2x.png';
                    temp.textContent = celsius + '°C';
                    city.textContent = data.name.replace(/\s*(municipality|kommun)\s*/i, '');

                    widget.classList.remove('loading');
                })
                .catch(function () {
                    widget.classList.add('error');
                });
        },
        function () {
            widget.classList.add('error');
        }
    );
});
