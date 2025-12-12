import { supabase } from '../config/supabase.js';
import { getStockPrice } from '../services/googleFinanceService.js';
import { getAIInsight } from '../services/geminiService.js';
import { sendTestEmail } from '../services/emailService.js';

export const addStock = async (req, res) => {
    try {
        const { stockSymbol, buyPrice, targetPrice, stopLoss, quantity } = req.body;
        const userId = req.userId;

        // Validation
        if (!stockSymbol || !buyPrice || !targetPrice || !stopLoss) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (buyPrice <= 0 || targetPrice <= 0 || stopLoss <= 0) {
            return res.status(400).json({ message: 'Prices must be positive numbers' });
        }

        // Verify stock exists by fetching price
        try {
            await getStockPrice(stockSymbol);
        } catch (error) {
            return res.status(400).json({ message: 'Invalid stock symbol or unable to fetch price' });
        }

        const { data: stock, error } = await supabase
            .from('stocks')
            .insert([{
                user_id: userId,
                stock_symbol: stockSymbol.toUpperCase(),
                buy_price: buyPrice,
                target_price: targetPrice,
                stop_loss: stopLoss,
                quantity: quantity || 1
            }])
            .select()
            .single();

        if (error) {
            throw error;
        }

        res.status(201).json({
            message: 'Stock added successfully',
            stock
        });
    } catch (error) {
        console.error('Add stock error:', error);
        res.status(500).json({ message: 'Server error while adding stock' });
    }
};

export const getUserStocks = async (req, res) => {
    try {
        const userId = req.userId;

        const { data: stocks, error } = await supabase
            .from('stocks')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            throw error;
        }

        // Fetch current prices for all stocks
        const stocksWithPrices = await Promise.all(
            stocks.map(async (stock) => {
                try {
                    const priceData = await getStockPrice(stock.stock_symbol);
                    const profitLoss = ((priceData.currentPrice - stock.buy_price) / stock.buy_price) * 100;

                    return {
                        _id: stock.id,
                        userId: stock.user_id,
                        stockSymbol: stock.stock_symbol,
                        buyPrice: parseFloat(stock.buy_price),
                        targetPrice: parseFloat(stock.target_price),
                        stopLoss: parseFloat(stock.stop_loss),
                        quantity: stock.quantity,
                        lastAlertPrice: stock.last_alert_price ? parseFloat(stock.last_alert_price) : null,
                        createdAt: stock.created_at,
                        currentPrice: priceData.currentPrice,
                        changePercent: priceData.changePercent,
                        profitLoss: profitLoss.toFixed(2),
                        profitLossAmount: ((priceData.currentPrice - stock.buy_price) * stock.quantity).toFixed(2)
                    };
                } catch (error) {
                    return {
                        _id: stock.id,
                        userId: stock.user_id,
                        stockSymbol: stock.stock_symbol,
                        buyPrice: parseFloat(stock.buy_price),
                        targetPrice: parseFloat(stock.target_price),
                        stopLoss: parseFloat(stock.stop_loss),
                        quantity: stock.quantity,
                        createdAt: stock.created_at,
                        currentPrice: null,
                        changePercent: null,
                        profitLoss: null,
                        error: 'Unable to fetch current price'
                    };
                }
            })
        );

        res.status(200).json({ stocks: stocksWithPrices });
    } catch (error) {
        console.error('Get stocks error:', error);
        res.status(500).json({ message: 'Server error while fetching stocks' });
    }
};

export const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { targetPrice, stopLoss, quantity } = req.body;

        const updateData = {};
        if (targetPrice) updateData.target_price = targetPrice;
        if (stopLoss) updateData.stop_loss = stopLoss;
        if (quantity) updateData.quantity = quantity;
        updateData.updated_at = new Date().toISOString();

        const { data: stock, error } = await supabase
            .from('stocks')
            .update(updateData)
            .eq('id', id)
            .eq('user_id', userId)
            .select()
            .single();

        if (error || !stock) {
            return res.status(404).json({ message: 'Stock not found' });
        }

        res.status(200).json({
            message: 'Stock updated successfully',
            stock
        });
    } catch (error) {
        console.error('Update stock error:', error);
        res.status(500).json({ message: 'Server error while updating stock' });
    }
};

export const deleteStock = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const { error } = await supabase
            .from('stocks')
            .delete()
            .eq('id', id)
            .eq('user_id', userId);

        if (error) {
            return res.status(404).json({ message: 'Stock not found' });
        }

        res.status(200).json({ message: 'Stock deleted successfully' });
    } catch (error) {
        console.error('Delete stock error:', error);
        res.status(500).json({ message: 'Server error while deleting stock' });
    }
};

export const getLivePrice = async (req, res) => {
    try {
        const { symbol } = req.params;
        const priceData = await getStockPrice(symbol);
        res.status(200).json(priceData);
    } catch (error) {
        console.error('Get price error:', error);
        res.status(500).json({ message: error.message });
    }
};

export const getStockAIInsight = async (req, res) => {
    try {
        const { symbol, price, changePercent } = req.body;

        if (!symbol || price === undefined || changePercent === undefined) {
            return res.status(400).json({ message: 'Symbol, price, and changePercent are required' });
        }

        const insight = await getAIInsight(symbol, price, changePercent);
        res.status(200).json(insight);
    } catch (error) {
        console.error('Get AI insight error:', error);
        res.status(500).json({ message: 'Server error while getting AI insight' });
    }
};

export const getStockAlerts = async (req, res) => {
    try {
        const userId = req.userId;
        const { stockId } = req.params;

        let query = supabase
            .from('alerts')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(50);

        if (stockId) {
            query = query.eq('stock_id', stockId);
        }

        const { data: alerts, error } = await query;

        if (error) {
            throw error;
        }

        // Format alerts to match frontend expectations
        const formattedAlerts = alerts.map(alert => ({
            _id: alert.id,
            userId: alert.user_id,
            stockId: alert.stock_id,
            stockSymbol: alert.stock_symbol,
            alertType: alert.alert_type,
            triggerPrice: parseFloat(alert.trigger_price),
            buyPrice: parseFloat(alert.buy_price),
            profitPercent: parseFloat(alert.profit_percent),
            message: alert.message,
            createdAt: alert.created_at
        }));

        res.status(200).json({ alerts: formattedAlerts });
    } catch (error) {
        console.error('Get alerts error:', error);
        res.status(500).json({ message: 'Server error while fetching alerts' });
    }
};

// Test email endpoint
export const testEmail = async (req, res) => {
    try {
        const userId = req.userId;

        // Get user email
        const { data: user, error } = await supabase
            .from('users')
            .select('email')
            .eq('id', userId)
            .single();

        if (error || !user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const result = await sendTestEmail(user.email);

        if (result.success) {
            res.status(200).json({
                message: 'Test email sent successfully! Check your inbox.',
                email: user.email
            });
        } else {
            res.status(500).json({
                message: 'Failed to send test email',
                error: result.message
            });
        }
    } catch (error) {
        console.error('Test email error:', error);
        res.status(500).json({ message: 'Server error while sending test email' });
    }
};
