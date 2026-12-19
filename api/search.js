export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const q = req.query.q || "android";
  const limit = req.query.limit || 12;

  try {
    const host = ["https://ws75", "aptoide", "com"].join(".");
    const url = `${host}/api/7/apps/search?query=${encodeURIComponent(q)}&limit=${limit}`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Gagal mengambil data katalog" });
  }
}
