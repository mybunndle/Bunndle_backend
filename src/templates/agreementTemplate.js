import { AGREEMENT_CONFIG } from "./agreementConfig.js";

// ============================================================
// EXIT CHARGES & DEPRECIATION POLICY URL (Clause 12.6)
// Re-exported from agreementConfig.js for convenience.
// ============================================================

export const EXIT_POLICY_URL = AGREEMENT_CONFIG.links.exitPolicyUrl;

// ============================================================
// FORMAT INTEGER IN INDIAN NUMBERING (e.g. 3000 -> "3,000")
// ============================================================

const formatInrInteger = (value) => {
  return Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
};

// ============================================================
// HTML ESCAPE HELPER
//
// Prevents user-supplied text (name, address, bank details, etc.)
// from breaking HTML markup or injecting unexpected tags.
// ============================================================

const escapeHtml = (value) => {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

// ============================================================
// BUILD AGREEMENT HTML
// ============================================================

export const buildAgreementHtml = (data) => {
  const esc = escapeHtml;
  const {
    page,
    typography,
    company,
    authorisedSignatory,
    ownership,
    payment,
    lockIn,
    exitCharges,
    depreciation,
    settlement,
    legal,
    links,
  } = AGREEMENT_CONFIG;

  const { marginsPt } = page;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Asset Fraction Ownership and Fixed Rental Agreement</title>
  <style>
    @page {
      size: ${page.widthPt}pt ${page.heightPt}pt;
      margin: ${marginsPt.top}pt ${marginsPt.right}pt ${marginsPt.bottom}pt ${marginsPt.left}pt;
    }

    * {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: ${typography.textColor};
      font-family: ${typography.fontFamily};
      font-size: ${typography.paragraphSizePt}pt;
      font-weight: 400;
      line-height: 1.32;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .doc-title {
      font-size: ${typography.titleSizePt}pt;
      font-weight: 700;
      text-align: center;
      text-transform: uppercase;
      letter-spacing: 0.2pt;
      margin: 0 0 14pt 0;
      color: ${typography.textColor};
    }

    p {
      font-size: ${typography.paragraphSizePt}pt;
      font-weight: 400;
      margin: 0 0 6pt 0;
      text-align: ${typography.textAlign};
      color: ${typography.textColor};
      overflow-wrap: break-word;
      word-wrap: break-word;
      orphans: 2;
      widows: 2;
    }

    .preamble-gap {
      margin-bottom: 8pt;
    }

    .and-line {
      margin: 6pt 0;
      font-weight: 400;
      text-align: left;
    }

    .align-left {
      text-align: left;
    }

    h2 {
      font-size: ${typography.clauseHeadingSizePt}pt;
      font-weight: 700;
      margin: 11pt 0 4pt 0;
      color: ${typography.textColor};
      break-after: avoid;
      page-break-after: avoid;
    }

    h3 {
      font-size: ${typography.subClauseHeadingSizePt}pt;
      font-weight: 700;
      margin: 8pt 0 3pt 0;
      color: ${typography.textColor};
      break-after: avoid;
      page-break-after: avoid;
    }

    .particulars-list {
      font-size: ${typography.detailsSizePt}pt;
      margin: 0 0 6pt 0;
      padding: 0;
      list-style: none;
      color: ${typography.textColor};
    }

    .particulars-list li {
      margin: 0 0 2pt 0;
      line-height: 1.3;
      overflow-wrap: break-word;
      word-wrap: break-word;
    }

    .bullet-list {
      font-size: ${typography.paragraphSizePt}pt;
      margin: 3pt 0 6pt 18pt;
      padding: 0;
      color: ${typography.textColor};
    }

    .bullet-list li {
      margin: 0 0 3.5pt 0;
      line-height: 1.32;
      text-align: ${typography.textAlign};
      overflow-wrap: break-word;
      word-wrap: break-word;
    }

    .policy-link {
      color: ${typography.linkColor};
      text-decoration: underline;
    }

    .declaration-heading {
      font-size: ${typography.clauseHeadingSizePt}pt;
      font-weight: 700;
      text-transform: uppercase;
      margin: 14pt 0 4pt 0;
      color: ${typography.textColor};
      break-after: avoid;
      page-break-after: avoid;
    }

    .signature-section {
      display: flex;
      justify-content: space-between;
      gap: 20pt;
      margin: 16pt 0 14pt 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .signature-box {
      flex: 1 1 50%;
      border: 1pt solid ${typography.textColor};
      padding: 9pt 12pt 10pt 12pt;
      font-size: ${typography.signatureSizePt}pt;
      line-height: 1.5;
      color: ${typography.textColor};
      overflow-wrap: break-word;
      word-wrap: break-word;
    }

    .signature-box .sig-title {
      font-weight: 700;
    }

    .signature-box .sig-line {
      font-weight: 700;
    }

    .timestamp-note {
      font-style: italic;
      font-size: ${typography.timestampSizePt}pt;
      color: ${typography.mutedColor};
      text-align: center;
      margin: 12pt auto 0 auto;
      line-height: 1.4;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .keep-together {
      break-inside: avoid;
      page-break-inside: avoid;
    }
  </style>
</head>
<body>
  <h1 class="doc-title">ASSET FRACTION OWNERSHIP AND FIXED RENTAL AGREEMENT</h1>

  <p class="preamble-gap">
    This Agreement is electronically executed on ${esc(data.agreementDateFormatted)} between:
  </p>

  <p>
    <strong>${esc(company.legalName)}</strong>, a company incorporated under the laws of ${esc(company.country)}, bearing CIN <strong>${esc(company.cin)}</strong>,
    having its registered office at <strong>${esc(company.registeredOffice)}</strong>, ${esc(company.country)}, operating under its trademark &ldquo;${esc(company.trademark)}&rdquo;, represented by its duly authorised
    signatory, hereinafter referred to as the &ldquo;Company&rdquo;;
  </p>

  <p class="and-line">AND</p>

  <p class="align-left">
    <strong>${esc(data.fullLegalName)}</strong>, residing at <strong>${esc(data.fullAddress)}</strong>, bearing PAN <strong>${esc(data.pan)}</strong>, mobile number <strong>${esc(data.mobile)}</strong>, and email address <strong>${esc(data.email)}</strong>,
    hereinafter referred to as the &ldquo;<strong>Fraction Owner</strong>&rdquo;.
  </p>

  <p>
    The Company and the Fraction Owner are individually referred to as a &ldquo;Party&rdquo; and collectively as the
    &ldquo;Parties&rdquo;. The Parties agree as follows:
  </p>

  <h2>1. Asset and Commercial Particulars</h2>
  <ul class="particulars-list">
    <li>Asset Name: ${esc(data.assetName)}</li>
    <li>Asset Code: ${esc(data.assetCode)}</li>
    <li>Registered Legal Owner: <strong>${esc(data.fullLegalName)}</strong></li>
    <li>Total Asset Value: &#8377;${esc(data.totalAssetValueFormatted)}</li>
    <li>Total Number of fractions: ${esc(data.totalFractions)}</li>
    <li>Amount Per Fraction: &#8377;${esc(data.amountPerFractionFormatted)}</li>
    <li>Number of Fractions Acquired: ${esc(data.fractionsAcquired)}</li>
    <li>Total Amount Paid: &#8377;${esc(data.totalAmountPaidFormatted)}</li>
    <li>Acquisition Date: ${esc(data.acquisitionDateFormatted)}</li>
    <li>Fixed Monthly Rental per Fraction: &#8377;${esc(data.rentalPerFractionFormatted)}</li>
    <li>Total Fixed Monthly Rental: &#8377;${esc(data.totalMonthlyRentalFormatted)}</li>
    <li>Rental Commencement Date: ${esc(data.rentalCommencementDateFormatted)}</li>
    <li>Rental Term: ${esc(data.rentalTermMonths)} months</li>
    <li>Rental Expiry Date: ${esc(data.rentalExpiryDateFormatted)}</li>
  </ul>

  <p>
    The Acquisition Date means the date on which cleared payment has been received and the fractions have been
    validly allotted or transferred following completion of the required documentation.
  </p>

  <h2>2. Fraction Owner Bank Details</h2>
  <ul class="particulars-list">
    <li>Account Holder Name: ${esc(data.accountHolderName)}</li>
    <li>Bank Name: ${esc(data.bankName)}</li>
    <li>Account Number: ${esc(data.accountNumber)}</li>
    <li>IFSC Code: ${esc(data.ifscCode)}</li>
    <li>Account Type: ${esc(data.accountType)}</li>
  </ul>

  <p>
    Designated Rental Payout Account: The above verified bank account shall be used for payment of monthly rental
    and other amounts payable to the Fraction Owner under this Agreement.
  </p>

  <h2>3. Eligibility and KYC</h2>
  <p>
    The Fraction Owner confirms that they are at least eighteen years old, legally competent to enter into this
    Agreement, and acquiring the fractions using lawfully sourced funds.
  </p>
  <p>
    The Fraction Owner shall provide accurate identity, address, PAN, bank account, and other required verification
    documents and promptly communicate any changes.
  </p>
  <p>
    False, forged, or misleading information may result in rejection, suspension, or cancellation, subject to applicable
    law. Such action shall not automatically forfeit ownership or amounts lawfully due.
  </p>

  <h2>4. Asset Fraction Ownership</h2>
  <p>
    The Company shall retain <strong>between ${esc(ownership.companyMinPercent)}% and ${esc(ownership.companyMaxPercent)}% ownership of the Asset</strong>. The corresponding remaining <strong>${esc(ownership.fractionOwnerMinPercent)}% to
    ${esc(ownership.fractionOwnerMaxPercent)}% ownership</strong> may be acquired by eligible Fraction Owners.
  </p>
  <p>
    The Fraction Owner shall hold only the percentage actually acquired, paid for, and legally documented. Unallocated
    fractions shall remain with their documented lawful holder.
  </p>
  <p>
    The Company shall disclose the legal title arrangement, existing financing, and material restrictions affecting the
    Asset before acquisition. Applicable ownership and transfer formalities shall be completed; a payment receipt or
    Platform entry alone does not replace them.
  </p>
  <p>
    The Fraction Owner&rsquo;s ownership percentage shall not be diluted without written consent, except where required
    by law or a binding order.
  </p>

  <h2>5. Acquisition and Operational Authority</h2>
  <p>
    The Company shall acknowledge payment and provide an acquisition statement recording the Asset, fractions
    acquired, ownership percentage, and Acquisition Date.
  </p>
  <p>
    If acquisition cannot be completed for reasons not attributable to the Fraction Owner, the amount received shall
    be refunded within <strong>${esc(settlement.cancellationRefundDaysWords)} (${esc(settlement.cancellationRefundDaysNumber)}) business days</strong> from confirmation of such cancellation, without an exit fee.
  </p>
  <p>
    The Fraction Owner authorises the Company to possess, commercially deploy, lease, operate, and manage the Asset
    during the agreed rental term.
  </p>
  <p>
    The Company may appoint lessees, operators, and service providers and shall exercise reasonable care in managing
    the Asset. The Fraction Owner shall not demand personal possession or interfere with daily operations unless
    separately agreed.
  </p>
  <p>
    Additional financing or security affecting the Fraction Owner&rsquo;s ownership shall require the necessary written
    consent.
  </p>

  <h2>6. Fixed Monthly Rental</h2>
  <p>
    The Company shall pay the Fraction Owner a fixed monthly rental of <strong>&#8377;${esc(data.totalMonthlyRentalFormatted)} (Rupees ${esc(data.totalMonthlyRentalWords)} Only)</strong>
    for the acquired fractions during the agreed rental term.
  </p>
  <p>
    The total monthly rental shall equal the fixed monthly rental per fraction multiplied by the number of fractions
    acquired.
  </p>
  <p>
    This amount shall remain unchanged during the rental term unless revised by mutual written agreement. It is a
    contractual payment obligation of the Company and is not calculated by distributing the Asset&rsquo;s actual monthly
    income.
  </p>
  <p>
    Asset vacancy, non-deployment, lessee payment delays or defaults, repairs, maintenance, and changes in operating
    income shall not reduce or suspend the fixed monthly rental.
  </p>
  <p>
    The exact ownership percentage retained by the Company and the corresponding ownership percentage available
    to Fraction Owners shall be disclosed in the Asset-specific acquisition statement and shall together equal 100%.
  </p>

  <h2>7. Payment Schedule</h2>
  <p>
    Monthly rental shall be paid between the ${esc(payment.payoutStartDay)} and ${esc(payment.payoutEndDay)} day of the following month to the Fraction Owner&rsquo;s verified
    bank account.
  </p>
  <p>
    Rental shall accrue from the Rental Commencement Date. For a partial month, rental shall be calculated
    proportionately using the eligible calendar days divided by the total calendar days in that month.
  </p>
  <p>
    Changes to bank details should be submitted at least ${esc(payment.bankChangeNoticeDaysWords)} days before the scheduled payout and shall be subject to
    verification.
  </p>

  <h2>8. Net Rental Amount and Final Disbursement</h2>
  <p>
    The rental amount specified under this Agreement shall constitute the final net rental payable and credited to the
    Fraction Owner&rsquo;s designated bank account.
  </p>
  <p>
    The agreed rental shall be deemed net of all applicable taxes, statutory deductions, TDS, maintenance, servicing,
    and upkeep expenses, as applicable under this Agreement.
  </p>
  <p>
    No further deduction shall be made towards taxes, TDS, or expenses already accounted for in determining the net
    rental, except where mandatorily required under applicable law.
  </p>

  <h2>9. Maintenance, Insurance, and Operating Costs</h2>
  <p>
    The Company shall arrange and bear the costs of routine maintenance, servicing, repairs, insurance, permits, and
    lawful operation during the rental term. Such costs, management fees, and reserves shall not be deducted again
    from the net fixed rental stated under this Agreement.
  </p>
  <p>
    The Company shall maintain appropriate insurance and reasonably pursue valid claims. Material damage, theft,
    prolonged downtime, or repossession risk shall be communicated to the Fraction Owner.
  </p>
  <p>
    Insurance recovery remains subject to policy conditions and the insurer&rsquo;s decision.
    Insurance proceeds shall be applied towards repair or lawful settlement of the Asset.
  </p>
  <p>
    Damage or loss shall not itself extinguish accrued rental or automatically end the rental obligation. Any termination
    and settlement following permanent loss shall be documented in writing or determined under applicable law.
  </p>
  <p>
    Neither Party is relieved of responsibility for losses caused by its negligence, fraud, or breach.
  </p>

  <h2>10. Delayed Rental Payments</h2>
  <p>
    If rental remains unpaid beyond the ${esc(payment.delayCompensationAfterDay)} day of the following month for reasons attributable to the Company, the
    Company shall pay delay compensation of &#8377;${esc(formatInrInteger(payment.delayCompensationPerFractionPerDay))} per Fraction per calendar day, starting from the ${esc(payment.delayCompensationStartDay)} day until the
    overdue rental is paid, subject to applicable law.
  </p>
  <p>
    The daily compensation shall be calculated based on the total number of Fractions held by the Fraction Owner
    under this Agreement and shall not multiply due to overlapping overdue monthly payments.
  </p>
  <p>
    Delay compensation shall not apply where payment is directly prevented by incorrect bank details supplied by the
    Fraction Owner, legally required restrictions, or a qualifying force majeure event.
  </p>
  <p>
    Lessee default, Asset vacancy, non-deployment, or lack of funds shall not excuse the Company&rsquo;s fixed rental
    payment obligation.
  </p>

  <h2>11. Lock-in Period and Early Exit</h2>
  <p>
    The minimum lock-in period shall be ${esc(lockIn.standardMonthsWords)} (${esc(lockIn.standardMonthsNumber)}) months from the Acquisition Date, unless otherwise expressly agreed
    in writing. Any voluntary exit before completion of the standard lock-in period shall require the Company&rsquo;s prior
    written approval.
  </p>
  <p>
    Where fractions are acquired under any offer, promotional scheme, or special arrangement providing additional
    benefits over and above the agreed fixed monthly rental, a mandatory minimum lock-in period of ${esc(lockIn.promotionalMonthsWords)} (${esc(lockIn.promotionalMonthsNumber)})
    months shall apply from the Acquisition Date.
  </p>
  <p>
    The Fraction Owner shall not be entitled to voluntarily exit or surrender such fractions before completion of the
    applicable promotional lock-in period, except where required by applicable law or arising from an unremedied
    material breach by the Company.
  </p>
  <p>
    Any permissible early exit shall be subject to the applicable exit charges, depreciation, and settlement provisions
    specified under Clause 12. No early exit charges shall apply where prohibited by law or arising from an unremedied
    material breach by the Company.
  </p>

  <h2>12. Exit Procedure, Depreciation and Settlement</h2>

  <h3>12.1. Applicable Exit Charges</h3>
  <p>
    Subject to the applicable lock-in period and exit eligibility, the following charges shall apply:
  </p>
  <ul class="bullet-list">
    <li>
      <strong>Before completion of ${esc(lockIn.standardMonthsWords)} months:</strong> An amount equivalent to one month&rsquo;s total fixed rental, a processing fee
      of &#8377;${esc(formatInrInteger(exitCharges.earlyExitProcessingFee))} plus applicable GST, and applicable depreciation, where such early exit is permitted.
    </li>
    <li>
      <strong>From completion of ${esc(lockIn.standardMonthsWords)} months and before completion of the agreed tenure:</strong> A transaction fee of &#8377;${esc(formatInrInteger(exitCharges.standardTransactionFee))}
      and applicable depreciation.
    </li>
    <li>
      <strong>Upon completion of the entire agreed tenure:</strong> A transaction fee of &#8377;${esc(formatInrInteger(exitCharges.fullTenureTransactionFee))} and applicable depreciation,
      excluding depreciation for the final year.
    </li>
  </ul>

  <h3>12.2. Depreciation</h3>
  <p>
    Before completion of ${esc(depreciation.finalYearExcludedMonthsWords)} (${esc(depreciation.finalYearExcludedMonthsNumber)}) months from the Acquisition Date, depreciation shall be calculated at ${esc(depreciation.firstYearMonthlyPercent)}% per
    completed month on the original acquisition value of the fractions.
  </p>
  <p>
    Upon completion of the first year, depreciation shall be calculated at ${esc(depreciation.firstYearAnnualPercent)}% of the original acquisition value.
    Thereafter, depreciation shall be calculated at ${esc(depreciation.subsequentAnnualPercent)}% per annum using the reducing balance method. Depreciation
    for additional completed months shall be calculated proportionately on the remaining value after the last
    completed year, without monthly compounding.
  </p>

  <h3>12.3. Full Tenure Completion Benefit</h3>
  <p>
    Upon successful completion of the entire agreed rental tenure, depreciation shall be calculated based on the agreed
    tenure duration, excluding the final ${esc(depreciation.finalYearExcludedMonthsWords)} (${esc(depreciation.finalYearExcludedMonthsNumber)}) months. No depreciation shall be charged for the final year.
  </p>
  <p>
    This benefit shall apply exclusively upon completion of the entire agreed tenure and shall not be applicable to
    premature exits, including exits during the final year.
  </p>

  <h3>12.4. Full Tenure Settlement and Extension</h3>
  <p>
    Upon completion of the entire agreed tenure, the Company shall repurchase the acquired fractions and credit the
    original acquisition amount, after applicable depreciation, transaction fees, and other deductions expressly
    authorised under this Agreement or required by law, to the Fraction Owner&rsquo;s verified bank account within ${esc(settlement.fullTenureMinDaysWords)}
    (${esc(settlement.fullTenureMinDaysNumber)}) to ${esc(settlement.fullTenureMaxDaysWords)} (${esc(settlement.fullTenureMaxDaysNumber)}) business days from the scheduled tenure completion date.
  </p>
  <p>
    Such settlement shall not depend upon the availability of a third-party purchaser or resale of the Asset.
  </p>
  <p>
    Alternatively, the Agreement may be renewed or extended only upon mutual written consent of both Parties before
    expiry, subject to mutually agreed rental, tenure, depreciation, and settlement terms. In the absence of such
    consent, the Company shall complete the full tenure settlement within the stipulated timeline.
  </p>
  <p>
    The applicable ownership transfer formalities shall be completed alongside the settlement, and the Company shall
    provide a statement detailing applicable deductions and the net settlement amount.
  </p>

  <h3>12.5. Early Exit Settlement</h3>
  <p>
    Any permissible early exit shall be subject to an approved lawful transfer or other agreed exit mechanism. The
    Company shall not be obligated to repurchase the fractions before completion of the agreed tenure unless
    separately agreed in writing.
  </p>
  <p>
    Settlement shall be completed within ${esc(settlement.earlyExitDaysWords)} (${esc(settlement.earlyExitDaysNumber)}) business days following receipt of cleared funds, where applicable,
    and completion of the required formalities. Ownership shall continue until the effective transfer date, and rental
    shall accrue until the effective exit date or expiry of the agreed rental tenure, whichever is earlier.
  </p>

  <h3>12.6. Detailed Depreciation Policy</h3>
  <p>
    For detailed exit charges, depreciation calculations, month-wise schedules, settlement calculations, illustrations,
    and examples, <a class="policy-link" href="${esc(links.exitPolicyUrl)}">Click Here</a> to view the Company&rsquo;s Exit Charges and Depreciation Policy applicable on the date of
    execution of this Agreement.
  </p>
  <p>
    The policy shall be read in conjunction with this Agreement, and in the event of any inconsistency, this Agreement
    shall prevail.
  </p>

  <h2>13. Rental Term, Transfer, and Risks</h2>
  <p>
    Upon expiry of the agreed rental tenure, future fixed rental accrual shall cease unless the Agreement is extended
    through mutual written consent. In the absence of such consent, the Company shall complete the full tenure
    settlement in accordance with Clause 12.
  </p>
  <p>
    Fractions may be sold, assigned, pledged, or otherwise transferred only through a permitted mechanism, subject
    to applicable law, KYC, and required documentation.
  </p>
  <p>
    The Fraction Owner acknowledges that Asset value and early exit timing may be affected by depreciation, damage,
    market demand, financing restrictions, and availability of buyers.
  </p>
  <p>
    The fixed rental is a contractual obligation of the Company and does not guarantee the Asset&rsquo;s market resale value.
    Recovery of contractual payments remains exposed to the Company&rsquo;s ability to meet its payment obligations.
  </p>
  <p>
    These acknowledgements shall not reduce the Company&rsquo;s agreed rental or full tenure settlement obligations or
    waive any rights arising from fraud, negligence, misrepresentation, or breach.
  </p>

  <h2>14. Records, Communication, and Amendments</h2>
  <p>
    The Company shall maintain Asset-specific ownership, rental, and settlement records and provide reasonable
    information necessary to verify the Fraction Owner&rsquo;s entitlement.
  </p>
  <p>
    No undisclosed fee or unrelated expense shall be deducted from amounts payable. Any additional contribution
    shall require a separate written agreement.
  </p>
  <p>
    The Fraction Owner authorises operational communications through phone, SMS, WhatsApp, email, and in-app
    notifications. Personal information shall be handled in accordance with applicable law and the disclosed privacy
    notice.
  </p>
  <p>
    Any changes affecting ownership, fixed rental, rental tenure, lock-in period, exit charges, depreciation, or settlement
    terms shall require the mutual written consent of both Parties, except where required by applicable law.
  </p>

  <h2>15. Breach and Force Majeure</h2>
  <p>
    A Party alleging material breach shall provide written notice and allow ${esc(legal.breachRemedyDays)} days for remedy where possible.
    Immediate protective action may be taken in cases of fraud, unlawful activity, or binding legal directions.
  </p>
  <p>
    Termination shall not automatically forfeit ownership, accrued rental, or amounts lawfully due. Both Parties shall
    cooperate in lawful transfer, alternative management, or settlement.
  </p>
  <p>
    A Party affected by force majeure shall promptly notify the other Party and take reasonable mitigation steps.
  </p>
  <p>
    Force majeure shall not cancel accrued rental and may delay payment only while directly prevented. Market
    changes, lessee default, lack of funds, or non-deployment alone shall not constitute force majeure.
  </p>

  <h2>16. Governing Law and Disputes</h2>
  <p>
    This Agreement shall be governed by Indian law. The Parties shall attempt amicable resolution within ${esc(legal.amicableResolutionDays)} days of
    written notice.
  </p>
  <p>
    Unresolved disputes shall be subject to competent courts at ${esc(legal.courtJurisdiction)}, subject
    to applicable law and statutory remedies.
  </p>
  <p>
    This Agreement and its completed particulars constitute the entire agreement, subject to applicable stamp duty,
    registration, transfer, and regulatory requirements.
  </p>

  <h2>17. Digital Execution</h2>
  <p>
    The Parties agree to execute this Agreement through legally permitted digital or electronic signatures. The Company
    shall be represented by its duly authorised signatory.
  </p>
  <p>
    All bracketed particulars shall be completed before signing. The completed Agreement and available authentication
    records, timestamps, and audit trail shall be retained, and a signed copy shall be provided to each Party.
  </p>
  <p>
    Digital execution does not dispense with applicable stamp duty, registration, or ownership transfer formalities. An
    unsigned signature field or typed name alone does not establish completion of the agreed signing process.
  </p>

  <div class="keep-together">
    <h2 class="declaration-heading">DECLARATION AND ACCEPTANCE</h2>
    <p>
      The Parties confirm that they have read, understood, and accepted this Agreement, including the ownership
      structure, fixed monthly rental, rental tenure, net rental provisions, applicable lock-in period, exit charges,
      depreciation, full tenure settlement, extension conditions, and digital execution provisions.
    </p>
    <p>
      The Fraction Owner further acknowledges having been provided access to the applicable Exit Charges and
      Depreciation Policy, including its detailed calculations, illustrations, and examples.
    </p>

    <div class="signature-section">
      <div class="signature-box">
        <div class="sig-title">For ${esc(company.legalName)}</div>
        <div class="sig-line">Name: ${esc(authorisedSignatory.name)}</div>
        <div class="sig-line">${esc(authorisedSignatory.designation)}</div>
        <div class="sig-line">Date &amp; Time : ${esc(data.paymentDateTime)}</div>
      </div>

      <div class="signature-box">
        <div class="sig-title">Fraction Owner</div>
        <div class="sig-line">Name: ${esc(data.fullLegalName)}</div>
        <div class="sig-line">PAN No : ${esc(data.pan)}</div>
        <div class="sig-line">Date &amp; Time : ${esc(data.paymentDateTime)}</div>
      </div>
    </div>

    <p class="timestamp-note">
      This Agreement was generated on ${esc(data.generatedDate)} at ${esc(data.generatedTime)} and digitally signed on ${esc(data.signingDate)} at ${esc(data.signingTime)}.
    </p>
  </div>
</body>
</html>`;
};

// ============================================================
// PDF FOOTER TEMPLATE (Rendered by Puppeteer on every page)
// ============================================================

export const AGREEMENT_FOOTER_TEMPLATE = `
  <div style="
    width: 100%;
    padding: 0 ${AGREEMENT_CONFIG.page.marginsPt.right}pt 8pt ${AGREEMENT_CONFIG.page.marginsPt.left}pt;
    font-family: ${AGREEMENT_CONFIG.typography.footerFontFamily};
    font-size: ${AGREEMENT_CONFIG.typography.footerSizePt}pt;
    color: ${AGREEMENT_CONFIG.typography.mutedColor};
    display: flex;
    justify-content: space-between;
    align-items: center;
  ">
    <span>${escapeHtml(AGREEMENT_CONFIG.company.legalName)} | ${escapeHtml(AGREEMENT_CONFIG.company.trademark)} trademark</span>
    <span>Page <span class="pageNumber"></span></span>
  </div>
`;
