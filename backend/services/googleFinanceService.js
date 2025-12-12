import axios from 'axios';
import * as cheerio from 'cheerio';

export const getStockPrice = async (symbol) => {
    try {
        // Format symbol for Google Finance (e.g., TCS:NSE)
        const formattedSymbol = symbol.includes(':') ? symbol : `${symbol}:NSE`;
        const url = `https://www.google.com/finance/quote/${formattedSymbol}`;

        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const $ = cheerio.load(response.data);

        // Extract current price
        const priceElement = $('div[class*="YMlKec fxKbKc"]').first();
        const currentPriceText = priceElement.text().replace(/[₹,]/g, '').trim();
        const currentPrice = parseFloat(currentPriceText);

        // Extract change percent
        const changeElement = $('div[class*="JwB6zf"]').first();
        const changeText = changeElement.text();
        const changePercentMatch = changeText.match(/([-+]?\d+\.?\d*)%/);
        const changePercent = changePercentMatch ? parseFloat(changePercentMatch[1]) : 0;

        // Extract additional data
        const dataElements = $('div[class*="P6K39c"]');
        let dayHigh = null;
        let dayLow = null;
        let marketCap = null;

        dataElements.each((i, elem) => {
            const label = $(elem).find('div[class*="mfs7Fc"]').text();
            const value = $(elem).find('div[class*="YMlKec"]').text();

            if (label.includes('High')) {
                dayHigh = parseFloat(value.replace(/[₹,]/g, ''));
            } else if (label.includes('Low')) {
                dayLow = parseFloat(value.replace(/[₹,]/g, ''));
            } else if (label.includes('Market cap')) {
                marketCap = value;
            }
        });

        if (isNaN(currentPrice)) {
            throw new Error('Could not parse stock price');
        }

        return {
            symbol: formattedSymbol,
            currentPrice,
            changePercent,
            dayHigh,
            dayLow,
            marketCap,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('Error fetching stock price:', error.message);
        throw new Error(`Failed to fetch stock price for ${symbol}`);
    }
};
