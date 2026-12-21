
document.addEventListener("DOMContentLoaded", function () {

    const mapElement = document.getElementById("map");

    if (!mapElement) {
        console.error("Map div not found");
        return;
    }

    mapElement.style.height = "300px";
    mapElement.style.width = "75%";
    mapElement.style.borderRadius = "20px";

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: mapElement,
        style: "mapbox://styles/mapbox/streets-v12",
        center: listing.geometry.coordinates,
        //  center: [78.0322, 27.1767],
        zoom: 9
    });

    map.on("load", function () {
        map.resize();
        console.log("Map is now ready!");
    });

    map.on("error", function (e) {
        console.log("Map error:", e.error);
    });
    
    const marker = new mapboxgl.Marker({color: 'red'})
        .setLngLat(listing.geometry.coordinates)
        .setPopup(new mapboxgl.Popup({offset: 25})
          .setHTML(`<h4>${listing.location}</h4> <p>Exact location provided after booking</p>`))
        .addTo(map);

});
