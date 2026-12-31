// ============================================================
// AGREEMENT CONFIGURATION
//
// Edit ONLY this file whenever company details, signatory,
// depreciation rates, exit fees, lock-in periods, timelines,
// court jurisdiction, or policy links change.
// ============================================================

export const AGREEMENT_CONFIG = {
  // ----------------------------------------------------------
  // PAGE CONFIGURATION (A4: 595.28 x 841.89 pt, 54 pt margins)
  // ----------------------------------------------------------
  page: {
    format: "A4",
    widthPt: 595.28,
    heightPt: 841.89,
    marginsPt: {
      top: 54,
      right: 54,
      bottom: 54,
      left: 54,
    },
  },

  // ----------------------------------------------------------
  // TYPOGRAPHY (Calibri throughout, sizes in pt)
  // ----------------------------------------------------------
  typography: {
    fontFamily:
      '"Calibri", "Carlito", "Liberation Sans", "Segoe UI", Arial, sans-serif',
    footerFontFamily: "Calibri, Arial, sans-serif",
    textColor: "#000000",
    mutedColor: "#555555",
    linkColor: "#1155cc",
    titleSizePt: 16,
    clauseHeadingSizePt: 12,
    subClauseHeadingSizePt: 11.5,
    paragraphSizePt: 11,
    detailsSizePt: 11,
    signatureSizePt: 10.5,
    timestampSizePt: 9,
    footerSizePt: 8,
    textAlign: "justify",
  },

  // ----------------------------------------------------------
  // COMPANY DETAILS (Preamble, Signature Box & Footer)
  // ----------------------------------------------------------
  company: {
    legalName: "Agent Alliance Private Limited",
    cin: "U74999UP2021PTC146734",
    registeredOffice:
      "4th Floor, Tower-1, Assotech Business Cresterra, Sector 135, Noida, Gautam Buddha Nagar, Uttar Pradesh - 201304",
    country: "India",
    trademark: "Bunndle",
  },

  // ----------------------------------------------------------
  // AUTHORISED SIGNATORY (Page 6 Signature Box)
  // ----------------------------------------------------------
  authorisedSignatory: {
    name: "NARENDRA KUMAR",
    designation: "Authorised Signatory",
  },

  // ----------------------------------------------------------
  // OWNERSHIP SPLIT (Clause 4)
  // ----------------------------------------------------------
  ownership: {
    companyMinPercent: 20,
    companyMaxPercent: 30,
    fractionOwnerMinPercent: 70,
    fractionOwnerMaxPercent: 80,
  },

  // ----------------------------------------------------------
  // PAYMENT SCHEDULE & DELAY COMPENSATION (Clauses 7 & 10)
  // ----------------------------------------------------------
  payment: {
    payoutStartDay: "7th",
    payoutEndDay: "10th",
    bankChangeNoticeDaysWords: "ten",
    delayCompensationPerFractionPerDay: 100, // in INR
    delayCompensationAfterDay: "10th",
    delayCompensationStartDay: "11th",
  },

  // ----------------------------------------------------------
  // LOCK-IN PERIOD (Clause 11)
  // ----------------------------------------------------------
  lockIn: {
    standardMonthsWords: "six",
    standardMonthsNumber: 6,
    promotionalMonthsWords: "twelve",
    promotionalMonthsNumber: 12,
  },

  // ----------------------------------------------------------
  // EXIT CHARGES (Clause 12.1)
  // ----------------------------------------------------------
  exitCharges: {
    earlyExitProcessingFee: 3000, // in INR (+ applicable GST)
    standardTransactionFee: 415, // in INR
    fullTenureTransactionFee: 415, // in INR
  },

  // ----------------------------------------------------------
  // DEPRECIATION RATES (Clauses 12.2 & 12.3)
  //
  // Example: To change annual depreciation from 10% to 7%,
  // update firstYearAnnualPercent and subsequentAnnualPercent to 7.
  // ----------------------------------------------------------
  depreciation: {
    firstYearMonthlyPercent: 1,
    firstYearAnnualPercent: 10,
    subsequentAnnualPercent: 10,
    finalYearExcludedMonthsWords: "twelve",
    finalYearExcludedMonthsNumber: 12,
  },

  // ----------------------------------------------------------
  // SETTLEMENT TIMELINES (Clauses 5, 12.4 & 12.5)
  // ----------------------------------------------------------
  settlement: {
    cancellationRefundDaysWords: "seven",
    cancellationRefundDaysNumber: 7,
    fullTenureMinDaysWords: "seven",
    fullTenureMinDaysNumber: 7,
    fullTenureMaxDaysWords: "ten",
    fullTenureMaxDaysNumber: 10,
    earlyExitDaysWords: "seven",
    earlyExitDaysNumber: 7,
  },

  // ----------------------------------------------------------
  // BREACH, DISPUTES & JURISDICTION (Clauses 15 & 16)
  // ----------------------------------------------------------
  legal: {
    breachRemedyDays: 15,
    amicableResolutionDays: 30,
    courtJurisdiction: "Noida, Gautam Buddha Nagar, Uttar Pradesh",
  },

  // ----------------------------------------------------------
  // EXTERNAL POLICY LINKS (Clause 12.6)
  // ----------------------------------------------------------
  links: {
    exitPolicyUrl:
      "https://www.bunndle.in/pdf/Bunndle_Exit_Terms_and_Depreciation.pdf",
  },
};
