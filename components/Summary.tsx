import React from 'react';

interface SummaryProps {
    total: number;
    currentDate: Date;
}

const Summary: React.FC<SummaryProps> = ({ total, currentDate }) => {
    const subtitle = `Total ganho em ${currentDate.getFullYear()}`;

    return (
        <div className="text-center">
            <p className="text-gray-400">{subtitle}</p>
            <p className="text-4xl md:text-5xl font-bold text-white mt-1">
                {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
        </div>
    );
};

export default Summary;