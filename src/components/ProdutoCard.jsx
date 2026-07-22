import React from 'react';

export function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="overflow-hidden h-48 bg-slate-100">
        <img 
          src={imagem || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop"} 
          alt={nome} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5 space-y-2">
        <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">{nome}</h3>
        <p className="text-slate-600 text-sm line-clamp-2">{descricao}</p>
        <div className="flex justify-between items-center pt-3">
          <span className="text-xl font-extrabold text-indigo-600">
            R$ {Number(preco).toFixed(2)}
          </span>
          <button className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-indigo-700 transition-all duration-200 shadow-sm active:scale-95">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}