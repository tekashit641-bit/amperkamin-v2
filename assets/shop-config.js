/*
 * AMPERKAMIN – company details used on the checkout page
 * (quote on screen and as PDF, pre-filled e-mail, confirmation page).
 * Same data as impressum.html – update both if something changes.
 */
window.SHOP = {
  name: "AMPERKAMIN",
  email: "de.kontakt@amperkamin.com",   // address that receives bank-transfer orders
  phone: "+49 178 4322763",
  address: ["Ampersand GmbH", "Sachsstraße 22", "50259 Pulheim", "Deutschland"],
  legal: ["Ampersand GmbH · Geschäftsführer: Marcel Nießen", "Amtsgericht Aachen, HRB 22273", "USt-IdNr.: DE319956711"],
  logo: "assets/img/logo-amperkamin-client.png",

  // Bank account for transfers. As soon as "iban" is filled in, the bank details are shown
  // on the quote, in the PDF and on the confirmation page. Empty = "we send you our bank details by e-mail".
  bank: {
    holder: "Ampersand GmbH",     // Kontoinhaber
    iban: "DE54 2022 0800 0076 0436 09",
    bic: "SXPYDEHHXXX",
    bankName: ""    // name of the bank
  },

  // Online payment (Stripe) is turned off: the site is hosted on GitHub Pages, which cannot run
  // the api/ functions. Set to true only once the site runs on Vercel with the Stripe keys
  // (see DEPLOIEMENT-STRIPE.md), and restore the Stripe paragraphs in agb.html / datenschutz.html
  // (kept in docs/stripe-rechtstexte.md).
  onlinePayment: false
};
