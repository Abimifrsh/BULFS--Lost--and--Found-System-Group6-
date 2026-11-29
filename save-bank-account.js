// api/save-bank-account.js
// POST /api/save-bank-account   body: { accountNumber, bankCode, bankName, accountName }

const { requireAuth } = require("../lib/requireAuth");
const { paystackGet } = require("../lib/paystack");
const { db, FieldValue } = require("../lib/firebaseAdmin");

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed." });
    }

    const decoded = await requireAuth(req);
    const { accountNumber, bankCode, bankName, accountName } = req.body;

    if (!accountNumber || !bankCode || !bankName || !accountName) {
      return res
        .status(400)
        .json({ error: "accountNumber, bankCode, bankName, and accountName are all required." });
    }

    // Re-verify server-side before saving, so a client can't skip verification.
    const verifyResult = await paystackGet(
      `/bank/resolve?account_number=${accountNumber}&bank_code=${bankCode}`
    );

    if (!verifyResult.status || verifyResult.data.account_name !== accountName) {
      return res
        .status(412)
        .json({ error: "Account details could not be re-verified. Please try again." });
    }

    await db.collection("users").doc(decoded.uid).set(
      {
        bankDetails: {
          accountNumber,
          bankCode,
          bankName,
          accountName,
          verified: true,
          verifiedAt: FieldValue.serverTimestamp(),
          recipientCode: null,
        },
      },
      { merge: true }
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(err.status || 500).json({ error: err.message });
  }
};
