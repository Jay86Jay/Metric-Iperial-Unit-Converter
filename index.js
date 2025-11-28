/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

//input-div
const convertBtn = document.getElementById("convert-btn")
const outputDiv = document.getElementById("output-div")

//output-div
let outputLengt = document.getElementById("length-output")
let outputVolume = document.getElementById("volume-output")
let outputMass = document.getElementById("mass-output")

function convert(){
    inputBox = Number(document.getElementById("input-box").value)
    //convert meters to feet
    metersFeet = inputBox * 3.2808399
    feetRound = Math.round(metersFeet * 1000) / 1000
     
    //convert feet to meters
    feetMeters = inputBox / 3.2808399
    metersRound = Math.round(feetMeters * 1000) / 1000
     
    //convert liters to gallons
    litersGallons = inputBox * 0.264172052
    gallonsRound = Math.round(litersGallons * 1000) / 1000
     
    //convert gallons to liters
    gallonsLiters = inputBox / 0.264172052
    litersRound = Math.round(gallonsLiters * 1000) / 1000
     
    //convert kilograms to pounds
    kilogramsPounds = inputBox * 2.20462262
    poundsRound = Math.round(kilogramsPounds * 1000) / 1000
     
    //convert pounds to kilograms
    poundsKilograms = inputBox / 2.20462262
    kilogramsRound = Math.round(poundsKilograms * 1000) / 1000
     
    //Output length
    outputLengt.innerHTML = `${inputBox} meters = ${feetRound} feet | ${inputBox} feet = ${metersRound} meters`
     
    //Output volume
    outputVolume.innerHTML = `${inputBox} liters = ${gallonsRound} gallons | ${inputBox} gallons = ${litersRound} liters`
     
    //Output mass
    outputMass.innerHTML = `${inputBox} kilograms = ${poundsRound} pounds | ${inputBox} pounds = ${kilogramsRound} kilograms`
}


