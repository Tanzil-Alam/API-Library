module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed." });
    }

    const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
    if (!query || query.length > 200) {
        return res.status(400).json({ error: "Enter a search query of 1 to 200 characters." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(503).json({ error: "Search is not configured on the server." });
    }

    let response;
    try {
        response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `Find 3 best developer APIs for: "${query}". Return JSON array with keys: name, description, link.`
                        }]
                    }],
                    generationConfig: { responseMimeType: "application/json" }
                })
            }
        );
    } catch {
        return res.status(502).json({ error: "Could not reach the search provider. Please try again." });
    }

    if (!response.ok) {
        return res.status(502).json({ error: "The search provider could not complete the request." });
    }

    let data;
    try {
        data = await response.json();
    } catch {
        return res.status(502).json({ error: "The search provider returned an invalid response." });
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    let results;
    try {
        results = JSON.parse(text);
    } catch {
        return res.status(502).json({ error: "The search provider returned invalid results." });
    }

    if (!Array.isArray(results)) {
        return res.status(502).json({ error: "The search provider returned invalid results." });
    }

    const safeResults = results
        .filter(item => item && typeof item.name === "string" && typeof item.description === "string" && typeof item.link === "string")
        .map(item => {
            let link;
            try {
                link = new URL(item.link);
            } catch {
                return null;
            }

            if (link.protocol !== "https:" && link.protocol !== "http:") {
                return null;
            }

            return {
                name: item.name,
                description: item.description,
                link: link.href
            };
        })
        .filter(Boolean)
        .slice(0, 3);

    return res.status(200).json({ results: safeResults });
};
