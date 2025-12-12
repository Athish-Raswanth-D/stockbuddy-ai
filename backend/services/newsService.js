// News Service for Stock News Aggregation and Summarization

export const getStockNews = async (symbol) => {
    try {
        // Note: In production, integrate with a news API like NewsAPI, Alpha Vantage, or similar
        // For now, returning mock data structure

        const mockNews = [
            {
                title: `${symbol} shows strong quarterly results`,
                source: 'Financial Times',
                publishedAt: new Date().toISOString(),
                url: '#',
                summary: 'Company reports better than expected earnings'
            },
            {
                title: `Market analysts upgrade ${symbol} rating`,
                source: 'Bloomberg',
                publishedAt: new Date(Date.now() - 86400000).toISOString(),
                url: '#',
                summary: 'Positive outlook from major investment firms'
            },
            {
                title: `${symbol} announces new product launch`,
                source: 'Reuters',
                publishedAt: new Date(Date.now() - 172800000).toISOString(),
                url: '#',
                summary: 'Innovation expected to drive growth'
            }
        ];

        return mockNews;
    } catch (error) {
        console.error('Error fetching news:', error);
        return [];
    }
};

export const summarizeNews = async (symbol, newsArticles) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return getFallbackNewsSummary(symbol);
        }

        const newsText = newsArticles.map(n => `${n.title}: ${n.summary}`).join('\n');

        const prompt = `Summarize these news articles about ${symbol} and provide sentiment analysis:

${newsText}

Provide:
{
  "overallSentiment": "Positive / Negative / Neutral",
  "sentimentScore": -100 to +100,
  "keySummary": "2-3 sentence summary",
  "impactAssessment": "Likely impact on stock price",
  "keyPoints": ["point1", "point2", "point3"]
}`;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            }
        );

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }

        return getFallbackNewsSummary(symbol);
    } catch (error) {
        console.error('Error summarizing news:', error);
        return getFallbackNewsSummary(symbol);
    }
};

const getFallbackNewsSummary = (symbol) => {
    return {
        overallSentiment: 'Neutral',
        sentimentScore: 0,
        keySummary: `Recent news about ${symbol} shows mixed signals. Monitor for further developments.`,
        impactAssessment: 'Neutral to slightly positive',
        keyPoints: [
            'Company fundamentals remain stable',
            'Market conditions are evolving',
            'Stay informed about sector trends'
        ]
    };
};
