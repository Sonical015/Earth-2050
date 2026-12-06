
// getting the sliders

let renewable = document.getElementById("renewable");
let deforestation = document.getElementById("deforestation");
let pollution = document.getElementById("pollution");
let restoration = document.getElementById("restoration");


// values shown beside the sliders

let renewableValue = document.getElementById("renewable-value");
let deforestationValue = document.getElementById("deforestation-value");
let pollutionValue = document.getElementById("pollution-value");
let restorationValue = document.getElementById("restoration-value");


// buttons

let runButton = document.getElementById("run-simulation");
let resetButton = document.getElementById("reset-simulation");


// original environmental values

let startingTemperature = 1.19;
let startingCO2 = 423.9;
let startingForest = 32;
let startingEnergy = 86.6;
let startingOcean = 72;
let startingBiodiversity = 70;


// updating slider numbers

function updateSliderValues() {

    renewableValue.innerText = renewable.value + "%";
    deforestationValue.innerText = deforestation.value + "%";
    pollutionValue.innerText = pollution.value + "%";
    restorationValue.innerText = restoration.value + "%";

}


// run this whenever a slider moves

renewable.addEventListener("input", updateSliderValues);
deforestation.addEventListener("input", updateSliderValues);
pollution.addEventListener("input", updateSliderValues);
restoration.addEventListener("input", updateSliderValues);


// simulation function

function runSimulation() {

    let r = Number(renewable.value);
    let d = Number(deforestation.value);
    let p = Number(pollution.value);
    let n = Number(restoration.value);


    // calculate environmental changes

    let temperatureChange =
        (50 - r) * 0.012 +
        d * 0.009 +
        p * 0.006 -
        n * 0.005;

    let co2Change =
        (50 - r) * 0.32 +
        d * 0.20 +
        p * 0.16 -
        n * 0.12;

    let forestChange =
        n * 0.12 -
        d * 0.13;

    let energyChange =
        (50 - r) * 0.30;


    // calculate final values for 2050

    let finalTemperature = startingTemperature + temperatureChange;
    let finalCO2 = startingCO2 + co2Change;
    let finalForest = startingForest + forestChange;
    let finalEnergy = startingEnergy + energyChange;

    let finalOcean =
        startingOcean +
        (50 - p) * 0.10 +
        n * 0.08 -
        d * 0.06;

    let finalBiodiversity =
        startingBiodiversity +
        n * 0.15 -
        d * 0.14 -
        p * 0.08;


    // keep values within reasonable display limits

    finalTemperature = Math.max(0, finalTemperature);
    finalCO2 = Math.max(0, finalCO2);
    finalForest = Math.max(0, Math.min(100, finalForest));
    finalEnergy = Math.max(0, Math.min(100, finalEnergy));
    finalOcean = Math.max(0, Math.min(100, finalOcean));
    finalBiodiversity = Math.max(0, Math.min(100, finalBiodiversity));


    // update the dashboard

    document.getElementById("temperature").innerText =
        "+" + finalTemperature.toFixed(2) + " °C";

    document.getElementById("co2").innerText =
        finalCO2.toFixed(1) + " ppm";

    document.getElementById("forest").innerText =
        finalForest.toFixed(1) + "%";

    document.getElementById("energy").innerText =
        finalEnergy.toFixed(1) + "%";

    document.getElementById("ocean").innerText =
        Math.round(finalOcean) + " / 100";

    document.getElementById("biodiversity").innerText =
        Math.round(finalBiodiversity) + " / 100";


    // update the year

    document.getElementById("current-year").innerText = "2050";


    // create a summary

    let message = "";

    if (finalTemperature < 1.8) {
        message = "Your decisions create a relatively positive climate scenario. ";
    }
    else if (finalTemperature < 2.5) {
        message = "Your decisions create a moderate climate challenge. ";
    }
    else {
        message = "Your decisions create a high climate risk scenario. ";
    }

    if (finalForest > startingForest) {
        message += "Forest coverage has increased. ";
    }
    else {
        message += "Forest coverage has decreased. ";
    }

    if (finalBiodiversity > startingBiodiversity) {
        message += "Biodiversity has improved.";
    }
    else {
        message += "Biodiversity has declined.";
    }

    document.getElementById("result-message").innerText = message;

}


// run button

runButton.addEventListener("click", runSimulation);


// reset everything

function resetSimulation() {

    renewable.value = 50;
    deforestation.value = 50;
    pollution.value = 50;
    restoration.value = 50;

    updateSliderValues();

    document.getElementById("temperature").innerText =
        "+1.19 °C";

    document.getElementById("co2").innerText =
        "423.9 ppm";

    document.getElementById("forest").innerText =
        "32%";

    document.getElementById("energy").innerText =
        "86.6%";

    document.getElementById("ocean").innerText =
        "72 / 100";

    document.getElementById("biodiversity").innerText =
        "70 / 100";

    document.getElementById("current-year").innerText =
        "2025";

    document.getElementById("result-message").innerText =
        "Run a simulation to see a possible future for Earth.";

}


resetButton.addEventListener("click", resetSimulation);


// initialise slider labels

updateSliderValues();
