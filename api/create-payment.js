const SUPABASE_URL = "https://gtgjxojobbljrvwppfzi.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_M91qcsHQee_BH4qvIn2oJA_oLKWpY--";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const authorization = req.headers.authorization || "";
  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Faça login para gerar o Pix." });
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/create-payment`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: authorization,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({})
    });

    const data = await response.json().catch(() => ({}));
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("Erro ao encaminhar criação de Pix ao Supabase:", error);
    return res.status(502).json({ error: "Não foi possível conectar ao serviço de pagamentos. Tente novamente." });
  }
}
