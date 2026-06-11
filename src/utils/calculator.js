/**
 * Calculates the Torrent Power electricity bill.
 * 
 * @param {Object} params
 * @param {string} params.category - 'RGP', 'GLP', 'BPL', 'Non-RGP'
 * @param {string} params.billingCycle - '1 Month', '2 Months'
 * @param {string} params.phase - 'Single Phase', 'Three Phase'
 * @param {number} params.load - Connected Load in kW
 * @param {number} params.units - Total units consumed
 * @param {boolean} params.isHostel - True if Hostel (only applicable for GLP)
 * @returns {Object} Detailed breakdown of the bill
 */
export function calculateBill({ category, billingCycle, phase, load, units, isHostel }) {
  const m = billingCycle === '2 Months' ? 2 : 1;
  const loadInkW = Math.max(1, load || 1); // Minimum 1 kW
  const totalUnits = Math.max(0, units || 0);

  let fixedCharges = 0;
  let energyCharges = 0;
  let energySlabsBreakdown = [];

  // --- 1. Fixed Charges (B) ---
  if (category === 'RGP') {
    fixedCharges = (phase === 'Single Phase' ? 25 : 65) * m;
  } else if (category === 'GLP') {
    fixedCharges = (phase === 'Single Phase' ? 30 : 70) * m;
  } else if (category === 'BPL') {
    fixedCharges = 5 * m;
  } else if (category === 'Non-RGP') {
    // Non-RGP logic per user clarification:
    // If load is 1 to 5 kW: Total Load * 70
    // If load is 6 to 15 kW: Total Load * 90
    // Do not split the load.
    if (loadInkW <= 5) {
      fixedCharges = loadInkW * 70 * m;
    } else {
      fixedCharges = loadInkW * 90 * m;
    }
  }

  // --- 2. Energy Charges (A) ---
  let remainingUnits = totalUnits;

  const addSlab = (unitsInSlab, rate, label) => {
    if (unitsInSlab > 0) {
      const charge = unitsInSlab * rate;
      energyCharges += charge;
      energySlabsBreakdown.push({ label, units: unitsInSlab, rate, charge });
    }
  };

  if (category === 'RGP') {
    const slab1Limit = 50 * m;
    const slab2Limit = 150 * m; // 51 to 200 is 150 units per month

    const slab1Units = Math.min(remainingUnits, slab1Limit);
    addSlab(slab1Units, 3.20, `0-${50 * m} units`);
    remainingUnits -= slab1Units;

    const slab2Units = Math.min(remainingUnits, slab2Limit);
    addSlab(slab2Units, 3.95, `${(50 * m) + 1}-${200 * m} units`);
    remainingUnits -= slab2Units;

    addSlab(remainingUnits, 5.00, `Above ${200 * m} units`);

  } else if (category === 'GLP') {
    const slab1Limit = 200 * m;

    const slab1Units = Math.min(remainingUnits, slab1Limit);
    addSlab(slab1Units, 4.10, `0-${200 * m} units`);
    remainingUnits -= slab1Units;

    addSlab(remainingUnits, 4.80, `Above ${200 * m} units`);

  } else if (category === 'BPL') {
    const slab1Limit = 50 * m;
    const slab2Limit = 150 * m;

    const slab1Units = Math.min(remainingUnits, slab1Limit);
    addSlab(slab1Units, 1.50, `0-${50 * m} units`);
    remainingUnits -= slab1Units;

    const slab2Units = Math.min(remainingUnits, slab2Limit);
    addSlab(slab2Units, 3.95, `${(50 * m) + 1}-${200 * m} units`);
    remainingUnits -= slab2Units;

    addSlab(remainingUnits, 5.00, `Above ${200 * m} units`);

  } else if (category === 'Non-RGP') {
    addSlab(remainingUnits, 4.60, 'All units');
  }

  // --- 3. Base FPPAS (C) ---
  const baseFPPAS = totalUnits * 3.72;

  // --- 4. Incremental FPPAS (D) ---
  const incrementalFPPAS = 0.034 * (energyCharges + fixedCharges + baseFPPAS);

  // --- 5. Total Before Tax (E) ---
  const totalBeforeTax = energyCharges + fixedCharges + baseFPPAS + incrementalFPPAS;

  // --- 6. Government Duty (F) ---
  let dutyPercentage = 0;
  if (category === 'RGP' || category === 'BPL') {
    dutyPercentage = 0.15;
  } else if (category === 'GLP') {
    dutyPercentage = isHostel ? 0.1125 : 0.15;
  } else if (category === 'Non-RGP') {
    dutyPercentage = 0.20;
  }

  const govtDuty = totalBeforeTax * dutyPercentage;

  // --- 7. Final Amount ---
  const finalAmount = totalBeforeTax + govtDuty;

  // Round values for display like official bill
  const round = (val) => Math.round(val * 100) / 100;

  return {
    energyCharges: round(energyCharges),
    fixedCharges: round(fixedCharges),
    baseFPPAS: round(baseFPPAS),
    incrementalFPPAS: round(incrementalFPPAS),
    totalBeforeTax: round(totalBeforeTax),
    govtDuty: round(govtDuty),
    dutyPercentage: dutyPercentage * 100,
    finalAmount: round(finalAmount),
    energySlabsBreakdown
  };
}
