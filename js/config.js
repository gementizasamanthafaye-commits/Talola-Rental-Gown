const CONFIG = {
  STORE_NAME: "TALOLA RENTAL DRESS",
  // Points to your Vercel serverless endpoint (/api/proxy)
  API_URL: "/api/proxy",
  // Fallback direct Apps Script URL if testing locally before Vercel deployment
  DIRECT_APPS_SCRIPT_URL: "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE",
  GCASH: {
    ACCOUNT_NAME: "KIARA LOUISE BARTOLOME",
    ACCOUNT_NUMBER: "09075393645",
    MASKED_DISPLAY: "******4264",
    // Dynamic QR generator encoding exact GCash payment details
    QR_API: "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data="
  }
};
