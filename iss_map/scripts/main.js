const init = () => {
    marker = L.marker([0, 0], {icon: icon})
    marker.addTo(map);
    map.setView([0, 0], 2);
}

const setISSPosition = () => {
    fetch("http://api.open-notify.org/iss-now.json").then(res => res.json()).then(result => {
        const latLong = [result.iss_position.latitude, result.iss_position.longitude]
        marker.setLatLng(latLong)
        map.setView(latLong);

    })
}

const map = L.map('map')
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const icon = L.icon({
    iconUrl: './images/iss.png',
    iconSize: [48, 48]
});

let marker;
init();

setISSPosition()


setInterval(() => {
    setISSPosition();
}, 2000)
