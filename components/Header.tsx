import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center">
            <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-red-500 via-amber-400 to-blue-500 tracking-tighter">
                27ºIEQ
            </h2>
            <div className="mt-2">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-blue-500">
                    Meta para o Novo Templo
                </h1>
                <p className="mt-2 text-base md:text-lg text-gray-400">
                    Seu painel de controle para uma vida financeira mais saudável.
                </p>
            </div>
        </header>
    );
};

export default Header;
