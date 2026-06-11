# Torrent Power Bill Calculator ⚡

A modern, highly interactive, and responsive web application designed to instantly calculate Torrent Power electricity bills based on the latest tariff structures, tax rules, and bimonthly adjustments.

## Features ✨

*   **Real-Time Calculations**: See your bill breakdown update instantly as you change any input.
*   **Exact Tariff Rules**: Accurately replicates Torrent Power's official formulas, including:
    *   **Category-Specific Slabs**: Separate slab rates for RGP (Residential), GLP, BPL, and Non-RGP (Commercial).
    *   **Bimonthly Multipliers**: Automatically doubles fixed charges and energy slab limits for 2-month billing cycles, protecting users from unfairly hitting higher rate brackets.
    *   **Phase & Load Logic**: Distinct fixed charge logic based on whether a connection is Single Phase/Three Phase, or based on the Connected Load (kW) for commercial users.
    *   **Tax Engine**: Correctly calculates Base FPPAS (@ ₹3.72/unit), Incremental FPPAS (@ 3.40%), and category-specific Government Duties (15%, 20%, or 11.25% for hostels).
*   **Line-by-Line Breakdown**: Replicates the exact visual breakdown found on physical Torrent Power bills, so you know exactly where your money is going.
*   **Premium UI/UX**: Built with a sleek, responsive design using Tailwind CSS, featuring glassmorphism elements, clean typography, and helpful tooltips.

## Tech Stack 🛠️

*   **Frontend Library:** React (via Vite)
*   **Styling:** Tailwind CSS v3
*   **Icons:** Lucide React
*   **Deployment:** Ready for deployment on platforms like Vercel, Netlify, or GitHub Pages.

## How to Run Locally 🚀

Follow these steps to run the calculator on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ahmedraza52/torrent-power-bill-calculator.git
    cd torrent-power-bill-calculator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:5173` (or the port provided in your terminal) to view the application.

## Building for Production 📦

To build the app for production, run:

```bash
npm run build
```

This will generate a `dist` folder containing the optimized, minified files ready for deployment.

---
*Disclaimer: This is a community-built calculator and is not officially affiliated with Torrent Power. Calculations are based on public tariff data and standard mathematical rounding.*
