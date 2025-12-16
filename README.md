## 🧭 TravelX Explorer – React + RTK Query (TypeScript)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

### 📁 Project Structure (RTK Standard)

```
src/
├── app/
│   ├── store.ts
│   └── api.ts
├── features/
│   └── destinations/
│       ├── destinationApi.ts
│       ├── types.ts
│       └── components/
│           ├── DestinationCard.tsx
│           ├── DestinationList.tsx
│           ├── AddDestinationForm.tsx
│           └── DestinationDashboard.tsx
├── App.tsx
├── main.tsx
├── index.css
└── db.json   (for JSON Server)
```

### Run server:
```sh
npx json-server --watch db.json --port 3001
```

### Packages to install
```sh
npm install json-server --save-dev
npm install @reduxjs/toolkit react-redux
```

**Note:**
- Run `npm run server` to start json server.

Try this `npx json-server --watch db.json --port 3001` if no need to install.