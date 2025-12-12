import axios from 'axios';

export const getAIInsight = async (symbol, price, changePercent) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

        const prompt = `You are a stock market analyst. Analyze the stock ${symbol} with current price ₹${price} and change of ${changePercent}%.

Provide a JSON response with the following structure:
{
  "summary": "Brief explanation of stock movement (2-3 sentences)",
  "risk": "Low/Medium/High",
  "trend": "Positive/Negative/Neutral",
  "beginnerTip": "Beginner-friendly advice (1-2 sentences)",
  "oneLine": "One-line insight about the stock trend"
}

Focus on:
- Why the stock moved (market sentiment, sector trends, general factors)
- Risk assessment for retail investors
- Simple, actionable advice for beginners
- Keep it concise and professional`;

        const response = await axios.post(url, {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }]
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const generatedText = response.data.candidates[0].content.parts[0].text;

        // Extract JSON from response
        const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const insight = JSON.parse(jsonMatch[0]);
            return insight;
        }

        // Fallback if JSON parsing fails
        return {
            summary: generatedText.substring(0, 200),
            risk: changePercent > 5 ? 'High' : changePercent > 2 ? 'Medium' : 'Low',
            trend: changePercent > 0 ? 'Positive' : changePercent < 0 ? 'Negative' : 'Neutral',
            beginnerTip: 'Monitor the stock closely and invest based on your risk appetite.',
            oneLine: `${symbol} is ${changePercent > 0 ? 'gaining' : 'losing'} momentum.`
        };
    } catch (error) {
        console.error('Error getting AI insight:', error.message);

        // Return fallback insight
        return {
            summary: `${symbol} is currently trading at ₹${price} with a change of ${changePercent}%. Market conditions are dynamic.`,
            risk: Math.abs(changePercent) > 5 ? 'High' : Math.abs(changePercent) > 2 ? 'Medium' : 'Low',
            trend: changePercent > 0 ? 'Positive' : changePercent < 0 ? 'Negative' : 'Neutral',
            beginnerTip: 'Always do your own research and invest according to your financial goals.',
            oneLine: `${symbol} shows ${changePercent > 0 ? 'upward' : 'downward'} movement today.`
        };
    }
};
