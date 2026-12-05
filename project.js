$("#cloud1").toggleClass("hidden");
$("#cloud2").toggleClass("hidden");
let cloudsVisible = false;
$("#CloudButton").click(function () {
  if (cloudsVisible === false) {
    $("#cloud1").toggleClass("hidden");
    $("#cloud2").toggleClass("hidden");
    $("#CloudButton").toggleClass("active");
    cloudsVisible = true;
  } else {
    $("#cloud1").toggleClass("hidden");
    $("#cloud2").toggleClass("hidden");
    $("#CloudButton").toggleClass("active");
    cloudsVisible = false;
  }
});

$("#rain").toggleClass("hidden");
let rainVisible = false;
$("#HeavyRainButton").click(function () {
  if (rainVisible === false) {
    $("#rain").toggleClass("hidden");
    $("#HeavyRainButton").toggleClass("active");
    rainVisible = true;
  } else {
    $("#rain").toggleClass("hidden");
    $("#HeavyRainButton").toggleClass("active");
    rainVisible = false;
  }
});

$("#lightning").toggleClass("hidden");
let lightningVisible = false;
$("#StormyNightButton").click(function () {
  if (lightningVisible === false) {
    $("#lightning").toggleClass("hidden");
    $("#StormyNightButton").toggleClass("active");
    lightningVisible = true;
  } else {
    $("#lightning").toggleClass("hidden");
    $("#StormyNightButton").toggleClass("active");
    lightningVisible = false;
  }
});

$("#snow").toggleClass("hidden");
let snowVisible = false;
$("#FallingSnowButton").click(function () {
  if (snowVisible === false) {
    $("#snow").toggleClass("hidden");
    $("#FallingSnowButton").toggleClass("active");
    snowVisible = true;
  } else {
    $("#snow").toggleClass("hidden");
    $("#FallingSnowButton").toggleClass("active");
    snowVisible = false;
  }
});

$("#wind").toggleClass("hidden");
let windVisible = false;
$("#WindyButton").click(function () {
  if (windVisible === false) {
    $("#wind").toggleClass("hidden");
    $("#WindyButton").toggleClass("active");
    windVisible = true;
  } else {
    $("#wind").toggleClass("hidden");
    $("#WindyButton").toggleClass("active");
    windVisible = false;
  }
});

$("#windy").toggleClass("hidden");
let windyVisible = false;
$("#WindyButton").click(function () {
  if (windyVisible === false) {
    $("#windy").toggleClass("hidden");
    $("#WindyButton").toggleClass("active");
    windyVisible = true;
  } else {
    $("#windy").toggleClass("hidden");
    $("#WindyButton").toggleClass("active");
    windyVisible = false;
  }
});

$("#foggy").toggleClass("hidden");
let foggyVisible = false;
$("#FoggyButton").click(function () {
  if (foggyVisible === false) {
    $("#foggy").toggleClass("hidden");
    $("#FoggyButton").toggleClass("active");
    foggyVisible = true;
  } else {
    $("#foggy").toggleClass("hidden");
    $("#FoggyButton").toggleClass("active");
    foggyVisible = false;
  }
});

//const rain = document.getElementById("rain");
//const windy = document.getElementsByClassName("windy");

//$("rain").toggleClass("windy");
$("#WindyButton").click(function () {
  //$("rain").toggleClass("windy");
  $("#WindyButton").toggleClass("active");
});


function updateImage() {
  document.getElementById("wintertree").src = document.getElementById("seasons").value;
};


const tempSlider = document.getElementById("tempSlider");
const mercury = document.getElementById("mercury");
const tempValue = document.getElementById("tempValue");

function updateThermometer() {
  const min = Number(tempSlider.min);
  const max = Number(tempSlider.max);
  const value = Number(tempSlider.value);
  const fillPercent = max > min ? ((value - min) / (max - min)) * 100 : 0;

  mercury.style.width = `${fillPercent}%`;
  tempValue.textContent = value;
  console.log(value)
  document.querySelectorAll(".ground, .ground2, .lake").forEach((ground) => {
    ground.style.setProperty(
      "--animation-start-color",
      getComputedStyle(ground).backgroundColor
    );
  });

  if (value < 30) {
    $("#snowyGround").removeClass("transition").addClass("transitioning");
    $("#normalGround").removeClass("transitioning").addClass("transition");
    $("#deadGround").removeClass("transitioning").addClass("transition");
  } else if (value <= 80) {
    $("#normalGround").removeClass("transition").addClass("transitioning");
    $("#snowyGround").removeClass("transitioning").addClass("transition");
    $("#deadGround").removeClass("transitioning").addClass("transition");
  } else {
    $("#deadGround").removeClass("transition").addClass("transitioning");
    $("#normalGround").removeClass("transitioning").addClass("transition");
    $("#snowyGround").removeClass("transitioning").addClass("transition");
  }
  if (value < 30) {
    $(".mercury-fill, .bulb, .thermometer-input").addClass("cold")
  } else { $(".mercury-fill, .bulb, .thermometer-input").removeClass("cold") }
}
tempSlider.addEventListener("input", updateThermometer);
updateThermometer();

(() => {
  const svg = document.getElementById("clockSvg");
  const dialMarkers = document.getElementById("dialMarkers");
  const hourGroup = document.getElementById("hourGroup");
  const minuteGroup = document.getElementById("minuteGroup");
  const hourHandle = document.getElementById("hourHandle");
  const minuteHandle = document.getElementById("minuteHandle");
  const timeInput = document.getElementById("timeInput");
  const sun = document.getElementById("sun");

  const SNAP_MINUTES = 5;
  let totalMinutes = 7 * 60;
  let activeHand = null;
  let lastAngle = 0;

  function updateSunPosition(dayMinutes) {
    const sunriseMinutes = 5 * 60;
    const sunsetMinutes = 21 * 60;
//Hides the sun when it is night time
    if (dayMinutes < sunriseMinutes || dayMinutes >= sunsetMinutes) {
      sun.classList.add("hidden");
      return;
    }

    sun.classList.remove("hidden");

    const daylightProgress = (dayMinutes - 360) / (840);
    const horizontalPosition = 5 + (daylightProgress * 90);
    const verticalPosition = 62 - (Math.sin(daylightProgress * Math.PI) * 62);

    sun.style.left = `${horizontalPosition}%`;
    sun.style.top = `${verticalPosition}%`;
  }

  function buildDial() {
    for (let i = 0; i < 60; i++) {
      const angle = i * 6;
      const isHour = i % 5 === 0;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", "0");
      line.setAttribute("y1", isHour ? "-129" : "-131");
      line.setAttribute("x2", "0");
      line.setAttribute("y2", isHour ? "-137" : "-136");
      line.setAttribute("class", isHour ? "tick-hour" : "tick-minute");
      line.setAttribute("transform", `rotate(${angle})`);
      dialMarkers.appendChild(line);
    }

    for (let h = 1; h <= 12; h++) {
      const rad = ((h * 30) - 90) * (Math.PI / 180);
      const radius = 114;
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", (Math.cos(rad) * radius));
      text.setAttribute("y", (Math.sin(rad) * radius));
      text.setAttribute("class", "hour-number");
      text.textContent = h;
      dialMarkers.appendChild(text);
    }
  }

  function getPointerAngle(event) {
    const rect = svg.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let degrees = Math.atan2(event.clientY - centerY, event.clientX - centerX) * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }

  function updateNightBackground(hour24) {
    if (hour24 >= 20 || hour24 < 6) {
      $("body").addClass("night");
    } else {
      $("body").removeClass("night");
    }
  }

  function render() {
    const dayMinutes = ((totalMinutes % 1440) + 1440) % 1440;
    const hours24 = Math.floor(dayMinutes / 60);
    const minutes = dayMinutes % 60;
    const hours12 = hours24 % 12;

    updateNightBackground(hours24);
    updateSunPosition(dayMinutes);
    hourGroup.setAttribute("transform", `rotate(${(hours12 * 30) + (minutes * 0.5)})`);
    minuteGroup.setAttribute("transform", `rotate(${minutes * 6})`);

    const formatted = `${String(hours24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    if (timeInput.value !== formatted) {
      timeInput.value = formatted;
      timeInput.dispatchEvent(new Event("change"));
    }
  }

  function startDrag(hand, event) {
    event.preventDefault();
    activeHand = hand;
    lastAngle = getPointerAngle(event);
    event.target.setPointerCapture(event.pointerId);
  }

  function onDrag(event) {
    if (!activeHand) return;

    const currentAngle = getPointerAngle(event);
    let deltaDegrees = currentAngle - lastAngle;
    if (deltaDegrees > 180) deltaDegrees -= 360;
    if (deltaDegrees < -180) deltaDegrees += 360;
    lastAngle = currentAngle;

    if (activeHand === "hour") {
      totalMinutes += deltaDegrees * 2;
    } else if (activeHand === "minute") {
      totalMinutes += deltaDegrees / 6;
    }

    const snapped = Math.round(totalMinutes / SNAP_MINUTES) * SNAP_MINUTES;
    const dayMinutes = ((snapped % 1440) + 1440) % 1440;
    const hours24 = Math.floor(dayMinutes / 60);
    const minutes = dayMinutes % 60;

    updateNightBackground(hours24);
    updateSunPosition(dayMinutes);
    hourGroup.setAttribute("transform", `rotate(${(hours24 % 12) * 30 + minutes * 0.5})`);
    minuteGroup.setAttribute("transform", `rotate(${minutes * 6})`);
    timeInput.value = `${String(hours24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }

  function endDrag() {
    if (!activeHand) return;
    totalMinutes = Math.round(totalMinutes / SNAP_MINUTES) * SNAP_MINUTES;
    activeHand = null;
    render();
  }

  hourHandle.addEventListener("pointerdown", (event) => startDrag("hour", event));
  minuteHandle.addEventListener("pointerdown", (event) => startDrag("minute", event));
  window.addEventListener("pointermove", onDrag);
  window.addEventListener("pointerup", endDrag);

  timeInput.addEventListener("input", () => {
    if (!timeInput.value) return;
    const [hours, minutes] = timeInput.value.split(":").map(Number);
    totalMinutes = hours * 60 + minutes;
    render();
  });

  buildDial();
  render();
})();

