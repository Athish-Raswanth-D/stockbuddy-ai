import cron from 'node-cron';
import { supabase } from '../config/supabase.js';
import { getStockPrice } from './googleFinanceService.js';
import { sendAlertEmail } from './emailService.js';

export const startPriceMonitoring = () => {
    // Run every 5 minutes
    cron.schedule('*/5 * * * *', async () => {
        console.log('Running price monitoring cron job...');

        try {
            // Fetch all stocks with user info
            const { data: stocks, error } = await supabase
                .from('stocks')
                .select(`
          *,
          users (email)
        `);

            if (error) {
                console.error('Error fetching stocks:', error);
                return;
            }

            for (const stock of stocks) {
                try {
                    // Fetch live price
                    const priceData = await getStockPrice(stock.stock_symbol);
                    const currentPrice = priceData.currentPrice;

                    // Calculate profit/loss percentage
                    const profitPercent = ((currentPrice - stock.buy_price) / stock.buy_price) * 100;

                    let shouldAlert = false;
                    let alertType = '';
                    let alertMessage = '';

                    // Check target price
                    if (currentPrice >= stock.target_price && (!stock.last_alert_price || stock.last_alert_price < stock.target_price)) {
                        shouldAlert = true;
                        alertType = 'TARGET_HIT';
                        alertMessage = `Target price reached for ${stock.stock_symbol}`;
                    }

                    // Check stop loss
                    else if (currentPrice <= stock.stop_loss && (!stock.last_alert_price || stock.last_alert_price > stock.stop_loss)) {
                        shouldAlert = true;
                        alertType = 'STOP_LOSS';
                        alertMessage = `Stop loss triggered for ${stock.stock_symbol}`;
                    }

                    // Check profit milestones (2%, 5%, 10%)
                    else if (profitPercent >= 10 && (!stock.last_alert_price || ((stock.last_alert_price - stock.buy_price) / stock.buy_price * 100) < 10)) {
                        shouldAlert = true;
                        alertType = 'PROFIT_10';
                        alertMessage = `${stock.stock_symbol} is up 10%!`;
                    }
                    else if (profitPercent >= 5 && (!stock.last_alert_price || ((stock.last_alert_price - stock.buy_price) / stock.buy_price * 100) < 5)) {
                        shouldAlert = true;
                        alertType = 'PROFIT_5';
                        alertMessage = `${stock.stock_symbol} is up 5%!`;
                    }
                    else if (profitPercent >= 2 && (!stock.last_alert_price || ((stock.last_alert_price - stock.buy_price) / stock.buy_price * 100) < 2)) {
                        shouldAlert = true;
                        alertType = 'PROFIT_2';
                        alertMessage = `${stock.stock_symbol} is up 2%!`;
                    }

                    if (shouldAlert) {
                        // Create alert record
                        await supabase
                            .from('alerts')
                            .insert([{
                                user_id: stock.user_id,
                                stock_id: stock.id,
                                stock_symbol: stock.stock_symbol,
                                alert_type: alertType,
                                trigger_price: currentPrice,
                                buy_price: stock.buy_price,
                                profit_percent: profitPercent,
                                message: alertMessage
                            }]);

                        // Send email
                        await sendAlertEmail(stock.users.email, {
                            stockSymbol: stock.stock_symbol,
                            alertType,
                            buyPrice: parseFloat(stock.buy_price),
                            currentPrice,
                            profitPercent,
                            targetPrice: parseFloat(stock.target_price),
                            stopLoss: parseFloat(stock.stop_loss)
                        });

                        // Update last alert price
                        await supabase
                            .from('stocks')
                            .update({ last_alert_price: currentPrice })
                            .eq('id', stock.id);

                        console.log(`Alert sent for ${stock.stock_symbol} - ${alertType}`);
                    }
                } catch (error) {
                    console.error(`Error processing stock ${stock.stock_symbol}:`, error.message);
                }
            }
        } catch (error) {
            console.error('Cron job error:', error);
        }
    });

    console.log('Price monitoring cron job started (runs every 5 minutes)');
};
