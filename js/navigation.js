'use strict';

// BOM 
// window
// navigator
// location
// history
// screen

const langBrowser = navigator.language;
const systemComp = navigator.userAgentData.platform;
const allComp = navigator.userAgent;
// const positionUser = navigator.geolocation.getCurrentPosition();
console.log(langBrowser);
console.log(systemComp);
console.log(allComp);
// console.log(positionUser);

navigator.geolocation.getCurrentPosition(function(position) {
    console.log("Latitude:", position.coords.latitude);
    console.log("Longitude:", position.coords.longitude);
});

