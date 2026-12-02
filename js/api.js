const TalolaAPI = {
  async request(method, action, payload = null) {
    const useDirect = window.location.protocol === "file:" || window.location.hostname === "localhost";
    const baseUrl = useDirect ? CONFIG.DIRECT_APPS_SCRIPT_URL : CONFIG.API_URL;

    try {
      if (method === "GET") {
        const res = await fetch(`${baseUrl}?action=${encodeURIComponent(action)}`);
        return await res.json();
      } else {
        const res = await fetch(baseUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, ...payload })
        });
        return await res.json();
      }
    } catch (err) {
      console.error("API Error:", err);
      return { status: "error", message: err.message };
    }
  },

  getProducts() {
    return this.request("GET", "products");
  },

  getReviews() {
    return this.request("GET", "reviews");
  },

  createOrder(orderData) {
    return this.request("POST", "createOrder", orderData);
  },

  addReview(reviewData) {
    return this.request("POST", "addReview", reviewData);
  },

  sendMessage(msgData) {
    return this.request("POST", "sendMessage", msgData);
  }
};
