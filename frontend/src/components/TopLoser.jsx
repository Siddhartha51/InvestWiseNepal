import React, {useEffect, useState} from 'react';
import { apiToken, fetchStockData } from '../services/api';
import { toast } from 'react-toastify';

const TopLoser = () => {

    const [losers, setLosers] = useState([]);

    useEffect(() => {
        const getTopLosers = async () => {
            try {
                const token = await apiToken();
                const stocks = await fetchStockData(token);

                const sortedLosers = stocks
                .filter(stock => parseFloat(stock.percentageChange) < 0)
                .sort((a, b) => parseFloat(a.percentageChange) - parseFloat(b.percentageChange))
                .slice(0, 5);

                setLosers(sortedLosers);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load top losers")
            }
        };

        getTopLosers();
    }, []);

  return (
    <div className='bg-white p-4 rounded-lg shadow-md'>
        <h2 className='text-lg font-bold text-center mb-3'>Top Losers</h2>
        <table className='w-full text-sm'>
            <thead>
                <tr className='text-left font-semibold'>
                    <th>S.N</th>
                    <th>Script</th>
                    <th>Points</th>
                    <th>%Change</th>

                </tr>
            </thead>
            <tbody>
                {losers.map((stock, index) => (
                    <tr key={stock.symbol} className="border-t">
                        <td>{index + 1}.</td>
                        <td className='font-semibold'>{stock.symbol}</td>
                        <td className='text-red-600'>{stock.pointChange}</td>
                        <td className='text-red-600'>{stock.percentageChange}%</td>

                    </tr>
                ))}
            </tbody>
        </table>

    </div>
  )
}

export default TopLoser