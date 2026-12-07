# COMP3074 Assignment 2 – React Native Pay Calculator

React Native (Expo) version of the Assignment 1 pay calculator.

## Features
- **Main screen**: enter hours worked, hourly rate and tax rate (%), then tap *Calculate* to see pay, overtime pay, total pay and tax.
- **About screen**: shows the student's full name and student ID.
- **Navigation drawer** (React Navigation) with *Pay Calculator* and *About* items. The About screen can also be opened from the "About this app" link, and has a *Back to Pay Calculator* button.
- Input validation: empty, non-numeric or negative values show an error instead of crashing.

## Calculation rules
- hours ≤ 40: `pay = hours × rate`, `overtime = 0`
- hours > 40: `pay = 40 × rate`, `overtime = (hours − 40) × rate × 1.5`
- `total = pay + overtime`
- `tax = pay × tax_rate`

## Project structure
```
App.js                        Drawer navigator setup
src/screens/MainScreen.js     Inputs, state, results
src/screens/AboutScreen.js    Name and student ID
src/utils/payCalculator.js    Validation and calculation logic
src/constants.js              Student name and ID
```

## Run on the Android Emulator
1. Start an emulator from Android Studio (Device Manager).
2. `npm install`
3. `npx expo start --android` (or `npx expo start`, then press `a`).
