import dotenv from "dotenv";
dotenv.config();

export const chatWithAI = async (req, res, next) => {
  const { message } = req.body;

  if (!message) {
    const error = new Error("Message is required");
    error.statusCode = 400;
    return next(error);
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "ShatApp",
      },
      body: JSON.stringify({
        model: "tngtech/deepseek-r1t2-chimera:free",
        messages: [{ role: "user", content: message }],
      }),
    });

    const data = await response.json();

    console.log(data)
    const answer = data?.choices?.[0]?.message?.content || "No response found.";

    res.status(200).json({ success: true, answer });
  } catch (error) {
    next(new Error("Failed to fetch response from AI"));
  }
};
