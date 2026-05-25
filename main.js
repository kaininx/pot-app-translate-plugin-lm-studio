async function translate(text, from, to, options) {
    const { config = {}, utils = {} } = options || {};
    const { tauriFetch: fetch } = utils;
    let {
        model,
        serverHost,
        serverPort,
        customPrompt
    } = config;

    model = typeof model === "string" ? model.trim() : model;
    if (!model) {
        throw "model not found";
    }

    serverHost = typeof serverHost === "string" ? serverHost.trim() : serverHost;
    if (!serverHost) {
        serverHost = "localhost";
    }

    serverPort = typeof serverPort === "string" ? serverPort.trim() : serverPort;
    if (!serverPort) {
        serverPort = "1234";
    }

    customPrompt = typeof customPrompt === "string" ? customPrompt.trim() : customPrompt;
    // Strip protocol prefix if user typed a full URL in the host field
    serverHost = serverHost.replace(/^https?:\/\//, "");
    // Strip trailing slash
    if (serverHost.endsWith('/')) {
        serverHost = serverHost.slice(0, -1);
    }
    const requestPath = `http://${serverHost}:${serverPort}/api/v1/chat`;

    if (!customPrompt) {
        customPrompt = [
            "You are a professional translation engine.",
            `Translate the following text from ${from} to ${to}.`,
            "Return only the translated text. Do not explain, summarize, or add commentary.",
            "Preserve the original meaning, tone, and style as much as possible.",
            "If the source text is empty or untranslatable, return an empty string."
        ].join(" ");
    } else {
        customPrompt = customPrompt.replaceAll("$from", from).replaceAll("$to", to);
    }

    const headers = {
        'Content-Type': 'application/json'
    };

    const body = {
        model,
        system_prompt: customPrompt,
        input: [
            {
                type: "text",
                content: text
            }
        ],
        temperature: 0,
        store: false
    };

    const res = await fetch(requestPath, {
        method: 'POST',
        url: requestPath,
        headers,
        body: {
            type: "Json",
            payload: body
        }
    });

    if (!res.ok) {
        throw `Http Request Error\nHttp Status: ${res.status}\n${JSON.stringify(res.data)}`;
    }

    const result = res.data;
    if (typeof result.content === "string") {
        return result.content;
    }
    if (Array.isArray(result.output)) {
        const content = result.output
            .filter((item) => item.type === "message" && typeof item.content === "string")
            .map((item) => item.content)
            .join("\n")
            .trim();
        if (content) {
            return content;
        }
    }

    throw `Unexpected LM Studio response\n${JSON.stringify(result)}`;
}
