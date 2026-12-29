// CT scans shown on /ct-scan-secunderabad. `code` is the Core/Hub test code; the live price and any preparation note
// are read from the app's catalogue (lib/ctFeed.mjs). `price` is only the fallback if the app can't be reached.
// Display names are ours; the final price is confirmed at booking.
export const ctScans = [
  { code: "CBR", name: "CT Brain (Plain)", price: 2400 },
  { code: "CTBRC", name: "CT Brain (with Contrast)", price: 3500 },
  { code: "CPNS2", name: "CT PNS, Coronal & Axial (Plain)", price: 3500 },
  { code: "CTHRCT", name: "HRCT Chest (Plain)", price: 4500 },
  { code: "CECT", name: "CT Chest (with Contrast) – CECT", price: 7000 },
  { code: "CABD", name: "CT Abdomen (Plain)", price: 6500 },
  { code: "CTSA", name: "CT Abdomen (with Contrast)", price: 7500 },
  { code: "CTKUB", name: "CT KUB (Plain)", price: 6000 },
];
