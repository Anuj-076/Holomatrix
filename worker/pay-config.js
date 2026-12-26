/* ============================================================================
   HOLOMATRIX PAYMENT CURRENCIES: the only file you edit to add or remove a currency, change a minimum or change the quick-amount buttons.
   code: { name, symbol, min (smallest donation), dec (decimals: 2 normally, 0 for yen-like currencies), chips (quick amounts) }
   UPI always uses Indian rupees (INR). Card uses CARD_CURRENCIES (through Razorpay; every currency except INR needs "international payments"
   switched on in your Razorpay account). PayPal uses PAYPAL_CURRENCIES (all of these are supported by PayPal).
   ============================================================================ */

export const CARD_CURRENCIES = {
  INR: { name: 'Indian rupee', symbol: '₹', min: 50, dec: 2, chips: [100, 250, 500, 1000, 2500] },
  USD: { name: 'US dollar', symbol: '$', min: 1, dec: 2, chips: [5, 10, 25, 50, 100] },
  EUR: { name: 'Euro', symbol: '€', min: 1, dec: 2, chips: [5, 10, 25, 50, 100] },
  GBP: { name: 'British pound', symbol: '£', min: 1, dec: 2, chips: [5, 10, 20, 50, 100] },
  AED: { name: 'UAE dirham', symbol: 'AED ', min: 4, dec: 2, chips: [20, 50, 100, 200, 500] },
  SGD: { name: 'Singapore dollar', symbol: 'S$', min: 2, dec: 2, chips: [5, 10, 25, 50, 100] },
  AUD: { name: 'Australian dollar', symbol: 'A$', min: 2, dec: 2, chips: [10, 20, 50, 100, 200] },
  CAD: { name: 'Canadian dollar', symbol: 'C$', min: 2, dec: 2, chips: [10, 20, 50, 100, 200] }
};

export const PAYPAL_CURRENCIES = {
  USD: { name: 'US dollar', symbol: '$', min: 1, dec: 2, chips: [5, 10, 25, 50, 100] },
  EUR: { name: 'Euro', symbol: '€', min: 1, dec: 2, chips: [5, 10, 25, 50, 100] },
  GBP: { name: 'British pound', symbol: '£', min: 1, dec: 2, chips: [5, 10, 20, 50, 100] },
  CAD: { name: 'Canadian dollar', symbol: 'C$', min: 2, dec: 2, chips: [10, 20, 50, 100, 200] },
  AUD: { name: 'Australian dollar', symbol: 'A$', min: 2, dec: 2, chips: [10, 20, 50, 100, 200] },
  SGD: { name: 'Singapore dollar', symbol: 'S$', min: 2, dec: 2, chips: [5, 10, 25, 50, 100] },
  JPY: { name: 'Japanese yen', symbol: '¥', min: 150, dec: 0, chips: [500, 1000, 2500, 5000, 10000] },
  CHF: { name: 'Swiss franc', symbol: 'CHF ', min: 1, dec: 2, chips: [5, 10, 25, 50, 100] },
  NZD: { name: 'New Zealand dollar', symbol: 'NZ$', min: 2, dec: 2, chips: [10, 20, 50, 100, 200] },
  HKD: { name: 'Hong Kong dollar', symbol: 'HK$', min: 8, dec: 2, chips: [40, 80, 200, 400, 800] },
  CNY: { name: 'Chinese yuan', symbol: 'CN¥', min: 7, dec: 2, chips: [35, 70, 180, 350, 700] },
  SEK: { name: 'Swedish krona', symbol: 'SEK ', min: 10, dec: 2, chips: [50, 100, 250, 500, 1000] },
  NOK: { name: 'Norwegian krone', symbol: 'NOK ', min: 10, dec: 2, chips: [50, 100, 250, 500, 1000] },
  DKK: { name: 'Danish krone', symbol: 'DKK ', min: 7, dec: 2, chips: [35, 70, 170, 350, 700] },
  PLN: { name: 'Polish zloty', symbol: 'PLN ', min: 4, dec: 2, chips: [20, 40, 100, 200, 400] },
  CZK: { name: 'Czech koruna', symbol: 'CZK ', min: 25, dec: 2, chips: [100, 250, 500, 1000, 2500] },
  HUF: { name: 'Hungarian forint', symbol: 'HUF ', min: 350, dec: 0, chips: [2000, 4000, 10000, 20000, 40000] },
  ILS: { name: 'Israeli shekel', symbol: '₪', min: 4, dec: 2, chips: [20, 40, 100, 200, 400] },
  MXN: { name: 'Mexican peso', symbol: 'MX$', min: 18, dec: 2, chips: [100, 200, 500, 1000, 2000] },
  BRL: { name: 'Brazilian real', symbol: 'R$', min: 5, dec: 2, chips: [25, 50, 100, 250, 500] },
  MYR: { name: 'Malaysian ringgit', symbol: 'RM', min: 5, dec: 2, chips: [20, 50, 100, 200, 500] },
  PHP: { name: 'Philippine peso', symbol: '₱', min: 55, dec: 2, chips: [250, 500, 1000, 2500, 5000] },
  THB: { name: 'Thai baht', symbol: '฿', min: 35, dec: 2, chips: [150, 300, 800, 1500, 3000] },
  TWD: { name: 'New Taiwan dollar', symbol: 'NT$', min: 30, dec: 0, chips: [150, 300, 800, 1500, 3000] }
};
