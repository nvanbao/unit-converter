# unit-converter

Simple unit conversion functions.

## Functions

- Length: kmToMiles, milesToKm
- Temperature: celsiusToFahrenheit, fahrenheitToCelsius, celsiusToKelvin, kelvinToCelsius
- Weight: kgToLb, lbToKg
- Volume: litersToGallons, gallonsToLiters
- Speed: kmhToMph, mphToKmh
- Data size: mbToGb, gbToMb
- Area: sqmToHectare, hectareToSqm, sqmToAcre, acreToSqm
- Time: hoursToMinutes, minutesToHours, minutesToSeconds, secondsToMinutes
- Energy: kcalToKj, kjToKcal
- Pressure: barToPsi, psiToBar

## Usage

    const { convert } = require("./src/convert");
    console.log(convert("kmToMiles", 10)); // 6.21

## CLI

    node bin/cli.js kmToMiles 10
    node bin/cli.js --list

## Test

    npm test

Tests also run automatically on every push through GitHub Actions.

## License

MIT
