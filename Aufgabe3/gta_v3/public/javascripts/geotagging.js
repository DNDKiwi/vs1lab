// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// The classes LocationHelper and MapManager are loaded from
// location-helper.js and map-manager.js (see index.ejs).

/**
 * Write the coordinates into the forms and show the map with markers
 * for the current location and all geotags of the discovery result list.
 * @param {string|number} latitude
 * @param {string|number} longitude
 */
function showLocation(latitude, longitude) {
    // Write the coordinates to the tagging form
    document.getElementById("latitude").value = latitude;
    document.getElementById("longitude").value = longitude;

    // Write the coordinates to the hidden fields of the discovery form
    document.getElementById("discovery_latitude").value = latitude;
    document.getElementById("discovery_longitude").value = longitude;

    // Read the geotags of the current result list from the data-tags attribute of the map
    const mapElement = document.getElementById("map");
    const tags = JSON.parse(mapElement.dataset.tags || "[]");

    // Remove the placeholder image and its caption
    document.getElementById("mapView")?.remove();
    document.querySelector("#map > span")?.remove();

    // Show the map with markers at the current location and for all geotags
    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    mapManager.updateMarkers(latitude, longitude, tags);
}

/**
 * 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 * The geolocation API is only called if the forms do not contain coordinates yet.
 */
function updateLocation() {
    const latitude = document.getElementById("latitude").value;
    const longitude = document.getElementById("longitude").value;

    if (latitude !== "" && longitude !== "") {
        // Coordinates were already delivered by the server: reuse them
        showLocation(latitude, longitude);
    } else {
        // No coordinates yet: ask the geolocation API
        LocationHelper.findLocation((location) => {
            showLocation(location.latitude, location.longitude);
        });
    }
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});
