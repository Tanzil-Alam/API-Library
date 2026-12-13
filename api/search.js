module.exports = async function (req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Use POST." });
    }

    const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
    const apiKey = process.env.GEMINI_API_KEY;

    if (!query) return res.status(400).json({ error: "Enter a search." });
    if (!apiKey) return res.status(500).json({ error: "Set GEMINI_API_KEY in Vercel." });

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: `Find 3 developer APIs for "${query}". Return JSON with name, description, and link.` }] }],
                    generationConfig: { responseMimeType: "application/json" }
                })
            }
        );
        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({ error: data.error?.message || "Gemini request failed." });
        }

        const results = JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text || "null");
        if (!Array.isArray(results)) throw new Error("Gemini returned invalid results.");

        return res.json({
            results: results
                .filter(api => api && typeof api.name === "string" && typeof api.description === "string" && typeof api.link === "string" && /^https?:\/\//i.test(api.link))
                .slice(0, 3)
        });
    } catch (error) {
        console.error(error);
        return res.status(502).json({ error: "Search failed. Check the Vercel function logs." });
    }
};
