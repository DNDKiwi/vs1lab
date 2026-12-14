// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/** * 
 * A class representing geotags.
 * GeoTag objects should contain at least all fields of the tagging form.
 */
class GeoTag {

    /**
     * Create a new GeoTag.
     * @param {string} name Name of the location
     * @param {number|string} latitude Latitude of the location
     * @param {number|string} longitude Longitude of the location
     * @param {string} hashtag Hashtag of the location (e.g. '#sight')
     */
    constructor(name, latitude, longitude, hashtag) {
        this.name = name;
        this.latitude = parseFloat(latitude);
        this.longitude = parseFloat(longitude);
        this.hashtag = hashtag;
    }
    
}

module.exports = GeoTag;
