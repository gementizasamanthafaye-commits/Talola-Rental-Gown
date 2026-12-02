export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;

  if (!APPS_SCRIPT_URL) {
    return res.status(500).json({
      status: "error",
      message: "APPS_SCRIPT_URL environment variable is not configured on Vercel."
    });
  }

  try {
    if (req.method === "GET") {
      const action = req.query.action || "products";
      const response = await fetch(`${APPS_SCRIPT_URL}?action=${encodeURIComponent(action)}`);
      const data = await response.json();
      return res.status(200).json(data);
    }

    if (req.method === "POST") {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body)
      });
      const data = await response.json();
      return res.status(200).json(data);
    }

    return res.status(405).json({ status: "error", message: "Method not allowed" });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
}
