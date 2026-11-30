// Shared by the site and the Netlify functions, so the discount shown and the
// discount charged come from the same place. Plain values only — no React.

export const DISCOUNT_CODE = 'FIRSTRX';
export const DISCOUNT_PCT = 15;

// Off: the checkout couldn't stop the code being reused, and FIRSTRX moves to
// Shopify's discount codes. While false, the banner and code field are hidden
// and the payment function never applies a discount.
export const DISCOUNT_ACTIVE = false;

