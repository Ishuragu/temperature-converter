document.addEventListener("DOMContentLoaded", () => {
  let tempCelsius, tempFarenheit;

  function temperatureConversion(tempCelsius) {
    tempFarenheit = (tempCelsius * 9) / 5 + 32;
    return tempFarenheit;
  }

  document.getElementById("showTemp").addEventListener("click", function () {
    tempCelsius = document.getElementById("tempCelsius").value;
    document.getElementById("tempFarenheit").value =
      temperatureConversion(tempCelsius);
  });
});
