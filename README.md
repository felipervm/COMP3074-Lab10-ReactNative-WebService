# COMP3074 — Lab Exercise 10: React Native Web Service

**Course:** COMP3074 — Mobile Application Development I  
**Lab:** Lab Ex 10 — Consuming an External Web Service with React Native  
**Student:** Felipe Mattos

## Overview

An Expo/React Native contact directory that consumes the public [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) REST API. Built to follow the provided COMP3074 web-service lab handout.

### Features

- Retrieve all 10 remote contacts using `fetch`, `async/await` and JSON.
- Display contact names and emails with a performant `FlatList`.
- Navigate from **Contact List** to **Contact Details** using React Navigation native stack.
- Pass only the selected `userId` to the details screen and fetch `GET /users/{id}`.
- Display the full record: ID, name, username, email, phone, website, street, suite, city, zip code, latitude, longitude and company information.
- Open the Android dialer with `Linking` and the `tel:` scheme.
- Show loading states, readable errors and Retry controls.

## Project structure

```text
App.js
index.js
app.json
package.json
src/
  api/
    usersApi.js
  components/
    ContactRow.js
    DetailRow.js
  screens/
    ContactListScreen.js
    ContactDetailsScreen.js
```

## Requirements

- Node.js and npm
- Android Studio with an Android Virtual Device (AVD)
- Expo CLI, launched through `npx`
- Internet connection to access JSONPlaceholder

## Running in Android Emulator

```powershell
git clone https://github.com/felipervm/COMP3074-Lab10-ReactNative-WebService.git
cd COMP3074-Lab10-ReactNative-WebService
npm.cmd install
npx.cmd expo install --fix
npm.cmd start
```

Start an emulator in **Android Studio → Device Manager**, then press **a** in the Expo terminal. On Windows PowerShell, `npm.cmd` and `npx.cmd` avoid execution-policy errors involving `npm.ps1`.

The app uses Expo and JavaScript; no API key or environment secrets are required.

## REST endpoints

| Method | URL | Usage |
| --- | --- | --- |
| GET | `https://jsonplaceholder.typicode.com/users` | Contact list |
| GET | `https://jsonplaceholder.typicode.com/users/{id}` | Selected contact details |

API calls are isolated in `src/api/usersApi.js`. Errors are handled when responses are not successful or the network is unavailable.

## Verification

The following functionality was demonstrated on an Android Pixel emulator:

- Contact list loaded all 10 JSONPlaceholder users.
- Opening Leanne Graham displayed contact information, complete address and geo coordinates, and company details.
- Tapping the phone number opened the Android dialer with the number prefilled.

Loading and network-error handling are implemented; a network-failure screenshot was not collected. Actual telephone calls are not necessary for this lab.

## Test checklist

- [x] Android emulator launches the application
- [x] Contact list loads remotely using Fetch
- [x] Names are displayed through FlatList
- [x] Tapping a contact navigates to Details
- [x] Details are fetched by user ID rather than passed as an entire record
- [x] Full nested address/geo and company fields are displayed
- [x] Android dialer opens through Linking
- [x] Back navigation is available through the native stack
- [x] Loading and error states implemented
- [ ] Network failure tested manually on the emulator

## Submission

D2L **Lab Ex 10** requests **the link to this public Git repository**. No `node_modules/` or machine-specific files are committed.

**Repository:** https://github.com/felipervm/COMP3074-Lab10-ReactNative-WebService
