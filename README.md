# COMP3074 — Lab Exercise 10

**Student:** Felipe da Rocha Vieira Mattos  
**Student ID:** 101581203  
**Course:** COMP3074 — Mobile Application Development I

## About this lab

For Lab 10, I built a simple contact list app using React Native and Expo. The app gets its data from the JSONPlaceholder API, so the contacts are fetched from a web service instead of being stored directly in the project.

The main idea is to load a list of users, select a contact, and see their full information on a separate screen. I also added the option to tap a phone number and open the Android dialer.

## What the app does

- Fetches the list of users from `https://jsonplaceholder.typicode.com/users`.
- Shows each person's name and email in a `FlatList`.
- Uses React Navigation to move between the contact list and details screen.
- Fetches the selected person's details using their ID.
- Displays their contact information, address, coordinates, and company details.
- Opens the phone dialer when the phone number is tapped.
- Shows loading messages and handles API errors with an option to retry.

I used `fetch` with `async/await` for the API requests and `Linking` for the phone dialer.

## Running the project

You'll need Node.js, npm, Android Studio, and an Android emulator.

Clone this repository and run:

```powershell
git clone https://github.com/felipervm/COMP3074-Lab10-ReactNative-WebService.git
cd COMP3074-Lab10-ReactNative-WebService
npm.cmd install
npx.cmd expo install --fix
npm.cmd start
```

Open an emulator from **Android Studio → Device Manager**, then press **a** in the Expo terminal to launch the app.

I'm using `npm.cmd` and `npx.cmd` here because PowerShell on Windows can sometimes block the regular npm scripts.

## Project files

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

The API requests are in `src/api/usersApi.js`, and the two main screens are in `src/screens/`.

## Testing

I ran the app on a **Pixel 7 Android emulator** using Expo. I checked that the list loaded all 10 contacts and that selecting a contact opened the details screen with the information from the API.

I also tested the phone number on Leanne Graham's profile. Tapping it opened the Android dialer with the number already filled in.

Loading and error handling are included in the code, although I haven't manually tested the app with the network disconnected.

## Submission

This repository contains my code for **COMP3074 Lab Exercise 10**.

**GitHub:** https://github.com/felipervm/COMP3074-Lab10-ReactNative-WebService
