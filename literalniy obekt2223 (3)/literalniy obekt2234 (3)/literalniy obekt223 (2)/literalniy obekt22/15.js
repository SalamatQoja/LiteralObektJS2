const geoLocation = {
  latitude: 0,
  longitude: 0,
  
  setCoordinates(lat, lon) {
    this.latitude = lat;
    this.longitude = lon;
  },
  
  getDistance(lat, lon) {
    const toRad = (value) => (value * Math.PI) / 180;
  
    const R = 6371; 
    const dLat = toRad(lat - this.latitude);
    const dLon = toRad(lon - this.longitude);
    const lat1 = toRad(this.latitude);
    const lat2 = toRad(lat);
  
    const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) *
        Math.cos(lat1) *
        Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
    return R * c;
  },
  

  displayCoordinates() {
    return `shirota: ${this.latitude}, visota: ${this.longitude}`;
  },
  };
  
geoLocation.setCoordinates(52.5200, 13.4050); 
console.log(geoLocation.displayCoordinates()); 
console.log(geoLocation.getDistance(48.8566, 2.3522)); 
  