# Buy - Shopping List App

A React Native shopping list app built with Expo. Add, track, and manage your grocery items with local persistence using AsyncStorage.

## Features

- **Add items** — Add new items to your shopping list with a custom description
- **Filter by status** — View items as Pending or Done
- **Toggle status** — Mark items as purchased or move them back to pending
- **Remove items** — Delete individual items from the list
- **Clear all** — Remove all items at once (with confirmation)
- **Persistent storage** — Data saved locally with AsyncStorage

## Tech Stack

- **React Native** 0.81.5
- **Expo** ~54
- **TypeScript**
- **AsyncStorage** — Local data persistence
- **Lucide React Native** — Icons

## Getting Started

### Prerequisites

- Node.js
- npm or yarn
- Expo Go app (for testing on a physical device)

### Installation

```bash
npm install
```

### Running the App

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

Scan the QR code with the Expo Go app (Android) or Camera app (iOS) to open the app on your device.

## Project Structure

```
src/
├── app/
│   └── Home/           # Main screen
├── components/
│   ├── Button/
│   ├── Filter/
│   ├── Input/
│   ├── Item/
│   └── StatusIcon/
├── storage/
│   └── itemsStorage.ts # AsyncStorage logic
└── types/
    └── FilterStatus.ts
```

## License MIT 
