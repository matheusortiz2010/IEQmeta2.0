import React, { useState, useMemo, useCallback } from 'react';
import { Transaction } from '../types';
import Summary from './Summary';
import IncomeChart from './IncomeChart';

interface DashboardProps {
    transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const handlePrev = useCallback(() => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setFullYear(newDate.getFullYear() - 1);
            return newDate;
        });
    }, []);

    const handleNext = useCallback(() => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setFullYear(newDate.getFullYear() + 1);
            return newDate;
        });
    }, []);

    const { filteredTransactions, totalIncome, displayDate } = useMemo(() => {
        const year = currentDate.getFullYear();
        const startDate = new Date(year, 0, 1);
        const endDate = new Date(year, 11, 31, 23, 59, 59, 999);
        const dateLabel = year.toString();

        const filtered = transactions.filter(t => t.date >= startDate && t.date <= endDate);
        const total = filtered.reduce((sum, t) => sum + t.amount, 0);

        return { filteredTransactions: filtered, totalIncome: total, displayDate: dateLabel };
    }, [transactions, currentDate]);

    return (
        <div className="bg-gray-800/50 rounded-xl p-4 md:p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center bg-gray-900/30 rounded-lg p-2">
                <button onClick={handlePrev} className="p-2 rounded-full hover:bg-gray-700 transition-colors duration-200" aria-label="Ano anterior">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </button>
                <h3 className="text-xl font-semibold text-gray-100 text-center" aria-live="polite">
                    {displayDate}
                </h3>
                <button onClick={handleNext} className="p-2 rounded-full hover:bg-gray-700 transition-colors duration-200" aria-label="Próximo ano">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                </button>
            </div>

            <Summary total={totalIncome} currentDate={currentDate} />
            <div className="h-80 md:h-96">
                 <IncomeChart data={filteredTransactions} />
            </div>
        </div>
    );
};

export default Dashboard;