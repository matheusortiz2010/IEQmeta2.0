import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Transaction } from '../types';

interface IncomeChartProps {
    data: Transaction[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-800 p-2 border border-gray-700 rounded-md shadow-lg">
                <p className="label text-gray-300">{`Mês: ${label}`}</p>
                <p className="intro text-amber-400 font-bold">{`Ganho: ${payload[0].value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`}</p>
            </div>
        );
    }
    return null;
};

const IncomeChart: React.FC<IncomeChartProps> = ({ data }) => {
    const chartData = useMemo(() => {
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        const monthlyData = months.map(month => ({ name: month, Ganho: 0 }));
        data.forEach(t => {
            const monthIndex = t.date.getMonth();
            if (monthlyData[monthIndex]) {
                monthlyData[monthIndex].Ganho += t.amount;
            }
        });
        return monthlyData;
    }, [data]);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(245, 158, 11, 0.1)' }} />
                <Bar dataKey="Ganho" radius={[4, 4, 0, 0]}>
                    {
                        chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.Ganho > 0 ? '#f59e0b' : '#4b5563'} />
                        ))
                    }
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default IncomeChart;