// api/list-riders.js
// GET /api/list-riders   Admin-only.

const { requireAdmin } = require("../lib/requireAuth");
const { db } = require("../lib/firebaseAdmin");

module.exports = async (req, res) => {
  try {
    await requireAdmin(req);

    const snapshot = await db.collection("users").where("role", "==", "rider").get();

    const riders = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || data.displayName || "Unnamed rider",
        payoutReady: Boolean(data.bankDetails?.recipientCode),
        bankName: data.bankDetails?.bankName || null,
        accountName: data.bankDetails?.accountName || null,
      };
    });

    return res.status(200).json({ riders });
  } catch (err) {
    return res.status(err.status || 500).json({ error: err.message });
  }
};
