import puppeteer from "puppeteer";

import PurchaseHistory from "../model/purchaseHistoryModel.js";
import Asset from "../model/coAssetModel.js";
import BankAccount from "../model/bankAccountModel.js";

import { AGREEMENT_CONFIG } from "../templates/agreementConfig.js";
import {
  buildAgreementHtml,
  AGREEMENT_FOOTER_TEMPLATE,
} from "../templates/agreementTemplate.js";
import { uploadAgreementPdf } from "./imageStorageService.js";

// Convert typographic points (pt) to inches (in) for Puppeteer page.pdf margins
const ptToInches = (pt) => `${pt / 72}in`;

// ============================================================
// INDIAN TIME
//
// Existing approach preserved for generatedAt.
// ============================================================

const getIndianTime = () => {
  const istOffset = 5.5 * 60 * 60 * 1000;

  return new Date(Date.now() + istOffset);
};

// ============================================================
// DATE / TIME HELPERS
// ============================================================

const formatGeneratedDate = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
};

const formatGeneratedTime = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "UTC",
  })
    .format(date)
    .toUpperCase();
};

const formatIndianDate = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
};

const formatIndianTime = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(date)
    .toUpperCase();
};

const formatIndianDateTimeCompact = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  const datePart = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);

  return `${datePart} ${formatIndianTime(date)} IST`;
};

// ============================================================
// AMOUNT FORMAT
// ============================================================

const formatAmount = (value) => {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

// ============================================================
// NUMBER TO INDIAN WORDS
// ============================================================

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

const belowHundredToWords = (number) => {
  if (number < 20) {
    return ONES[number];
  }

  const tens = Math.floor(number / 10);

  const ones = number % 10;

  return [TENS[tens], ONES[ones]].filter(Boolean).join(" ");
};

const numberToIndianWords = (value) => {
  let number = Math.round(Number(value || 0));

  if (number === 0) {
    return "Zero";
  }

  const parts = [];

  const crore = Math.floor(number / 10000000);

  if (crore) {
    parts.push(`${numberToIndianWords(crore)} Crore`);

    number %= 10000000;
  }

  const lakh = Math.floor(number / 100000);

  if (lakh) {
    parts.push(`${numberToIndianWords(lakh)} Lakh`);

    number %= 100000;
  }

  const thousand = Math.floor(number / 1000);

  if (thousand) {
    parts.push(`${numberToIndianWords(thousand)} Thousand`);

    number %= 1000;
  }

  const hundred = Math.floor(number / 100);

  if (hundred) {
    parts.push(`${ONES[hundred]} Hundred`);

    number %= 100;
  }

  if (number > 0) {
    parts.push(belowHundredToWords(number));
  }

  return parts.join(" ");
};

// ============================================================
// GENERAL HELPERS
// ============================================================

const addMonths = (value, months) => {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  const result = new Date(date.getTime());

  result.setUTCMonth(result.getUTCMonth() + Number(months || 0));

  return result;
};

const firstValue = (...values) => {
  return values.find(
    (value) => value !== undefined && value !== null && value !== "",
  );
};

const requiredValue = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    throw new Error(`Agreement configuration missing: ${fieldName}`);
  }

  return value;
};

const cleanText = (value) => {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .replace(/\s+\./g, ".")
    .replace(/\s+:/g, ":")
    .trim();
};

// ============================================================
// BUILD AGREEMENT DATA
// ============================================================

const buildAgreementData = ({
  purchase,
  asset,
  bankAccount,
  formData,
  generatedAt,
}) => {
  if (!formData) {
    throw new Error("Agreement form data is required");
  }

  // Customer details
  const fullLegalName = cleanText(
    requiredValue(formData.fullLegalName, "Full Legal Name"),
  );

  const fullAddress = cleanText(
    requiredValue(formData.fullAddress, "Full Address"),
  );

  const pan = cleanText(requiredValue(formData.pan, "PAN")).toUpperCase();

  const mobile = cleanText(requiredValue(formData.mobile, "Mobile"));

  const email = cleanText(requiredValue(formData.email, "Email")).toLowerCase();

  // Payment date
  const paymentDate = requiredValue(purchase.paidAt, "PurchaseHistory.paidAt");

  // Asset details
  const assetName = cleanText(
    requiredValue(
      firstValue(purchase.assetSnapshot?.assetName, asset.assetName),
      "Asset Name",
    ),
  );

  const assetCode = cleanText(
    requiredValue(
      firstValue(purchase.assetSnapshot?.assetCode, asset.assetCode),
      "Asset Code",
    ),
  );

  const totalAssetValue = Number(
    firstValue(purchase.assetSnapshot?.assetCost, asset.assetCost, 0),
  );

  const totalFractions = Number(
    firstValue(purchase.assetSnapshot?.totalFractions, asset.totalFractions, 0),
  );

  if (!totalFractions || totalFractions <= 0) {
    throw new Error("Asset totalFractions is missing");
  }

  const fractionsAcquired = Number(purchase.fractionsPurchased || 0);

  if (!fractionsAcquired || fractionsAcquired <= 0) {
    throw new Error("Purchased fraction quantity is missing");
  }

  const amountPerFraction = Number(
    firstValue(
      purchase.amountPerFraction,
      purchase.assetSnapshot?.amountPerFraction,
      asset.amountPerFraction,
      0,
    ),
  );

  const totalAmountPaid = Number(purchase.totalAmount || 0);

  // Rental details
  const rentalPerFraction = Number(
    firstValue(
      purchase.assetSnapshot?.rentalAmountPerFraction,
      asset.rentalAmountPerFraction,
      0,
    ),
  );

  const totalMonthlyRental = rentalPerFraction * fractionsAcquired;

  const rentalCommencementDate = firstValue(
    purchase.rentalCommencementDate,
    asset.rentalCommencementDate,
    paymentDate,
  );

  const rentalTermMonths = Number(
    firstValue(purchase.assetSnapshot?.durationMonths, asset.durationMonths, 0),
  );

  if (!rentalTermMonths || rentalTermMonths <= 0) {
    throw new Error("Rental term/duration is missing");
  }

  const rentalExpiryDate = addMonths(rentalCommencementDate, rentalTermMonths);

  // Bank details (prefer request data because DB stores encrypted value + last4)
  const requestBank = formData.bankDetails || {};

  const accountHolderName = cleanText(
    requiredValue(
      firstValue(
        requestBank.accountHolderName,
        formData.accountHolderName,
        bankAccount?.accountHolderName,
      ),
      "Bank Account Holder Name",
    ),
  );

  const bankName = cleanText(
    requiredValue(
      firstValue(requestBank.bankName, formData.bankName, bankAccount?.bankName),
      "Bank Name",
    ),
  );

  const accountNumber = cleanText(
    requiredValue(
      firstValue(
        requestBank.accountNumber,
        formData.accountNumber,
        bankAccount?.accountNumber,
      ),
      "Full Bank Account Number",
    ),
  );

  const ifscCode = cleanText(
    requiredValue(
      firstValue(requestBank.ifscCode, formData.ifscCode, bankAccount?.ifscCode),
      "IFSC Code",
    ),
  ).toUpperCase();

  const accountType = cleanText(
    firstValue(
      requestBank.accountType,
      formData.accountType,
      bankAccount?.accountType,
      "SAVINGS",
    ),
  ).toUpperCase();

  return {
    agreementDate: paymentDate,
    acquisitionDate: paymentDate,
    paymentDate,
    generatedAt,

    // Pre-formatted date/time strings
    agreementDateFormatted: formatIndianDate(paymentDate),
    acquisitionDateFormatted: formatIndianDate(paymentDate),
    rentalCommencementDateFormatted: formatIndianDate(rentalCommencementDate),
    rentalExpiryDateFormatted: formatIndianDate(rentalExpiryDate),
    paymentDateTime: formatIndianDateTimeCompact(paymentDate),
    generatedDate: formatGeneratedDate(generatedAt),
    generatedTime: formatGeneratedTime(generatedAt),
    signingDate: formatIndianDate(paymentDate),
    signingTime: `${formatIndianTime(paymentDate)} IST`,

    // Customer
    fullLegalName,
    fullAddress,
    pan,
    mobile,
    email,

    // Asset
    assetName,
    assetCode,
    totalAssetValue,
    totalAssetValueFormatted: formatAmount(totalAssetValue),
    totalFractions,
    amountPerFraction,
    amountPerFractionFormatted: formatAmount(amountPerFraction),
    fractionsAcquired,
    totalAmountPaid,
    totalAmountPaidFormatted: formatAmount(totalAmountPaid),

    // Rental
    rentalPerFraction,
    rentalPerFractionFormatted: formatAmount(rentalPerFraction),
    totalMonthlyRental,
    totalMonthlyRentalFormatted: formatAmount(totalMonthlyRental),
    totalMonthlyRentalWords: numberToIndianWords(totalMonthlyRental),
    rentalCommencementDate,
    rentalTermMonths,
    rentalExpiryDate,

    // Bank
    accountHolderName,
    bankName,
    accountNumber,
    ifscCode,
    accountType,
  };
};

// ============================================================
// SHARED PUPPETEER BROWSER (SINGLETON)
//
// Launching Chromium on every request takes ~2.5-4s.
// Reusing a single connected browser keeps subsequent PDF
// renders sub-second while auto-relaunching if it disconnects.
// ============================================================

let browserInstance = null;
let browserLaunchPromise = null;

const getLaunchOptions = () => {
  const launchOptions = {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--disable-extensions",
      "--no-first-run",
    ],
  };

  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    launchOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  return launchOptions;
};

const getBrowser = async () => {
  if (browserInstance?.connected) {
    return browserInstance;
  }

  if (!browserLaunchPromise) {
    browserLaunchPromise = puppeteer
      .launch(getLaunchOptions())
      .then((browser) => {
        browserInstance = browser;

        browser.on("disconnected", () => {
          if (browserInstance === browser) {
            browserInstance = null;
          }
        });

        return browser;
      })
      .finally(() => {
        browserLaunchPromise = null;
      });
  }

  return browserLaunchPromise;
};

export const closeAgreementBrowser = async () => {
  const browser = browserInstance;
  browserInstance = null;

  if (browser) {
    try {
      await browser.close();
    } catch {
      // Ignore errors if browser is already closed
    }
  }
};

// ============================================================
// RENDER HTML -> PDF BUFFER VIA PUPPETEER
// ============================================================

export const renderAgreementPdfBuffer = async (agreementData) => {
  const html = buildAgreementHtml(agreementData);

  const renderWithBrowser = async () => {
    const browser = await getBrowser();
    let page = null;

    try {
      page = await browser.newPage();

      await page.setContent(html, {
        waitUntil: "domcontentloaded",
      });

      const { format, marginsPt } = AGREEMENT_CONFIG.page;

      const pdfBytes = await page.pdf({
        format,
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: true,
        headerTemplate: "<div></div>",
        footerTemplate: AGREEMENT_FOOTER_TEMPLATE,
        margin: {
          top: ptToInches(marginsPt.top),
          right: ptToInches(marginsPt.right),
          bottom: ptToInches(marginsPt.bottom),
          left: ptToInches(marginsPt.left),
        },
      });

      return Buffer.from(pdfBytes);
    } finally {
      if (page && !page.isClosed()) {
        try {
          await page.close();
        } catch {
          // Ignore close error if browser disconnected
        }
      }
    }
  };

  try {
    return await renderWithBrowser();
  } catch (error) {
    // If cached browser died right before/during render, relaunch once
    if (!browserInstance?.connected) {
      browserInstance = null;
      return await renderWithBrowser();
    }

    throw error;
  }
};

// ============================================================
// MAIN AGREEMENT PDF GENERATOR
// ============================================================

export const generateAgreementPdf = async (purchaseHistoryId, formData) => {
  let purchase = null;

  /*
   * If user already generated an agreement before,
   * keep its URL so that a failed regeneration does not
   * destroy the previous successful agreement.
   */
  let previousAgreementUrl = null;

  /*
   * Capture generation time exactly once.
   */
  const generatedAt = getIndianTime();

  try {
    // ======================================================
    // PURCHASE HISTORY
    // ======================================================

    purchase = await PurchaseHistory.findById(purchaseHistoryId).select(
      "+documentGenerationError",
    );

    if (!purchase) {
      const error = new Error("Purchase history not found");
      error.statusCode = 404;
      throw error;
    }

    if (purchase.paymentStatus !== "SUCCESS") {
      const error = new Error(
        "Agreement can only be generated after successful payment",
      );
      error.statusCode = 400;
      throw error;
    }

    if (!purchase.paidAt) {
      const error = new Error(
        "Payment date is not available in purchase history",
      );
      error.statusCode = 400;
      throw error;
    }

    if (!formData) {
      const error = new Error("Agreement form data is required");
      error.statusCode = 400;
      throw error;
    }

    if (
      !formData.fullLegalName ||
      !formData.fullAddress ||
      !formData.pan ||
      !formData.mobile ||
      !formData.email
    ) {
      const error = new Error("Complete agreement form details are required");
      error.statusCode = 400;
      throw error;
    }

    previousAgreementUrl = purchase.documents?.digitalAgreement?.url || null;

    // Mark processing
    purchase.documentGenerationStatus = "PROCESSING";
    purchase.documentGenerationError = null;
    await purchase.save();

    // ======================================================
    // ASSET & BANK ACCOUNT (FETCH IN PARALLEL)
    // ======================================================

    const [asset, bankAccount] = await Promise.all([
      Asset.findById(purchase.assetId).lean(),
      purchase.bankAccountId
        ? BankAccount.findById(purchase.bankAccountId).lean()
        : Promise.resolve(null),
    ]);

    if (!asset) {
      const error = new Error("Asset not found");
      error.statusCode = 404;
      throw error;
    }

    if (!bankAccount && !formData.bankDetails) {
      const error = new Error(
        "Bank account details are not available for agreement generation",
      );
      error.statusCode = 400;
      throw error;
    }

    // ======================================================
    // BUILD AGREEMENT DATA & GENERATE PDF FROM HTML/CSS
    // ======================================================

    const agreementData = buildAgreementData({
      purchase,
      asset,
      bankAccount,
      formData,
      generatedAt,
    });

    const pdfBuffer = await renderAgreementPdfBuffer(agreementData);

    // ======================================================
    // AGREEMENT NUMBER & FILE NAME
    // ======================================================

    const suffix = purchase._id.toString().slice(-10).toUpperCase();
    const agreementNumber = `BND-AGR-${suffix}`;
    const generationId = Date.now();
    const fileName = `${agreementNumber}-${generationId}.pdf`;

    // ======================================================
    // IMAGEKIT UPLOAD
    // ======================================================

    const uploadedPdf = await uploadAgreementPdf(pdfBuffer, fileName);

    if (!uploadedPdf?.url) {
      throw new Error("Agreement PDF URL was not returned by ImageKit");
    }

    // ======================================================
    // SAVE LATEST AGREEMENT URL
    // ======================================================

    purchase.documents = purchase.documents || {};
    purchase.documents.digitalAgreement = {
      url: uploadedPdf.url,
    };
    purchase.documentGenerationStatus = "COMPLETED";
    purchase.documentGenerationError = null;
    await purchase.save();

    return {
      success: true,
      purchaseId: purchase._id,
      documentGenerationStatus: purchase.documentGenerationStatus,
      digitalAgreement: {
        url: uploadedPdf.url,
      },
      generatedAt,
    };
  } catch (error) {
    console.error("GENERATE AGREEMENT PDF ERROR:", error);

    if (purchase?._id) {
      try {
        const fallbackAgreementUrl =
          previousAgreementUrl ||
          purchase.documents?.digitalAgreement?.url ||
          null;

        const fallbackStatus = fallbackAgreementUrl ? "COMPLETED" : "FAILED";

        await PurchaseHistory.findByIdAndUpdate(purchase._id, {
          $set: {
            documentGenerationStatus: fallbackStatus,
            documentGenerationError: error.message,
          },
        });
      } catch (statusUpdateError) {
        console.error("FAILED TO UPDATE DOCUMENT STATUS:", statusUpdateError);
      }
    }

    throw error;
  }
};
