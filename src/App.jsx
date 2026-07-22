import React, { useState, useEffect } from 'react';
import { ProdutoCard } from './components/ProdutoCard';

export default function App() {
  const [produtos, setProdutos] = useState(() => {
    const salvos = localStorage.getItem('produtos_catalogo');
    if (salvos) {
      return JSON.parse(salvos);
    }
    return [
      {
        id: 1,
        nome: 'Oculos de Sol Minimalista',
        preco: 159.90,
        descricao: 'Protecao UV400 com armacao leve e elegante para qualquer ocasiao.',
        imagem: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500&auto=format&fit=crop'
      },
      {
        id: 2,
        nome: 'Mochila Executiva Impermeavel',
        preco: 249.00,
        descricao: 'Compartimento seguro para notebook, design moderno e material resistente a agua.',
        imagem: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop'
      },
      {
        id: 3,
        nome: 'Fone de Ouvido Bluetooth',
        preco: 199.90,
        descricao: 'Som estéreo de alta fidelidade com cancelamento de ruidos e bateria de longa duracao.',
        imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop'
      }
    ];
  });

  const [busca, setBusca] = useState('');
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('produtos_catalogo', JSON.stringify(produtos));
  }, [produtos]);

  const dispararToast = (mensagem) => {
    setToast(mensagem);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome || !preco || !descricao) {
      dispararToast('⚠️ Preencha todos os campos obrigatórios!');
      return;
    }

    setCarregando(true);

    setTimeout(() => {
      const novoProduto = {
        id: Date.now(),
        nome,
        preco: Number(preco),
        descricao,
        imagem: imagem || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop'
      };

      setProdutos([novoProduto, ...produtos]);
      setNome('');
      setPreco('');
      setDescricao('');
      setImagem('');
      setCarregando(false);
      dispararToast('✨ Produto cadastrado com sucesso!');
    }, 600);
  };

  const handleExcluir = (id) => {
    setProdutos(produtos.filter(produto => produto.id !== id));
    dispararToast('🗑️ Produto removido do catálogo.');
  };

  const produtosFiltrados = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  // Métricas rápidas profissionais
  const valorTotalEstoque = produtos.reduce((acc, p) => acc + Number(p.preco), 0);

  return (
    <div className="min-h-screen bg-sky-50 text-slate-800 font-sans pb-24 relative overflow-hidden flex">
      
      {/* Toast de Notificação Profissional Flutuante */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl border border-sky-500/40 text-xs font-bold tracking-wider animate-bounce">
          {toast}
        </div>
      )}

      {/* Sidebar Lateral de Navegação (Padrão Corporativo) */}
      <aside className="w-72 bg-white border-r-2 border-sky-200 hidden lg:flex flex-col justify-between p-8 sticky top-0 h-screen shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-lg font-black shadow-md shadow-blue-500/30">
              ⚡
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900">CatalogoPro</h1>
              <p className="text-[9px] uppercase tracking-widest font-extrabold text-blue-600">Enterprise v3.2</p>
            </div>
          </div>

          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md shadow-blue-500/20">
              📊 Painel Geral
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-sky-50 text-xs font-bold transition-colors">
              📦 Gerenciar Produtos
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-sky-50 text-xs font-bold transition-colors">
              📈 Relatórios e Estoque
            </a>
          </nav>
        </div>

        <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-700 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Servidor Ativo
          </div>
          <p className="text-[10px] text-slate-500">Sincronizado via LocalStorage</p>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <div className="flex-1 min-w-0">
        
        {/* Header Superior */}
        <header className="bg-white/90 backdrop-blur-md border-b-2 border-sky-200 sticky top-0 z-40 px-6 lg:px-10 h-20 flex justify-between items-center shadow-sm">
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-sm">⚡</div>
            <span className="font-black text-slate-900">CatalogoPro</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="text-xs font-bold text-slate-500">
              Total de Ativos: <span className="text-slate-900 font-black">{produtos.length}</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <div className="text-xs font-bold text-slate-500">
              Valor Bruto: <span className="text-blue-600 font-black">R$ {valorTotalEstoque.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 border-2 border-emerald-300 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-black tracking-wide flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
              Sistema Online
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 space-y-10">
          
          {/* Seção de Cadastro com Grid Organizado */}
          <section className="bg-white border-2 border-sky-200 p-8 md:p-10 rounded-[2.5rem] shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100 rounded-bl-full pointer-events-none opacity-50"></div>
            
            <div className="max-w-xl mb-8">
              <span className="px-3 py-1 bg-blue-50 border-2 border-blue-200 rounded-lg text-blue-700 text-[10px] font-black uppercase tracking-widest inline-block mb-2">
                Módulo de Inclusão
              </span>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">Cadastrar Novo Produto</h2>
              <p className="text-xs text-slate-500 mt-1">Preencha os campos abaixo para atualizar o banco de dados em tempo real.</p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-2">Nome do Produto *</label>
                <input 
                  type="text" 
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Tênis Esportivo" 
                  className="w-full px-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none text-xs font-bold transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-2">Preço (R$) *</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  placeholder="Ex: 299.90" 
                  className="w-full px-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none text-xs font-bold transition-all shadow-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-2">URL da Imagem (Opcional)</label>
                <input 
                  type="text" 
                  value={imagem}
                  onChange={(e) => setImagem(e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg" 
                  className="w-full px-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none text-xs font-bold transition-all shadow-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-2">Descrição Completa *</label>
                <textarea 
                  rows="3"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Detalhes e especificações técnicas..." 
                  className="w-full px-4 py-3.5 bg-sky-50/50 border-2 border-sky-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none text-xs font-bold resize-none transition-all shadow-sm"
                ></textarea>
              </div>

              <div className="md:col-span-2 pt-2">
                <button 
                  type="submit" 
                  disabled={carregando}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all shadow-md shadow-blue-500/20 text-xs tracking-wider uppercase active:scale-[0.99] border-2 border-blue-500 flex items-center justify-center gap-2"
                >
                  {carregando ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Processando Registro...
                    </>
                  ) : (
                    '🚀 Cadastrar Produto no Catálogo'
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* Seção de Inventário */}
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border-2 border-sky-200 p-6 md:p-8 rounded-[2rem] shadow-sm">
              <div>
                <h2 className="text-xl font-black text-slate-900">Inventário Tecnológico</h2>
                <p className="text-xs text-slate-500 mt-0.5">Gerenciamento ativo de ativos digitais e físicos</p>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="text-xs font-bold text-blue-700 bg-sky-50 border-2 border-sky-200 px-4 py-2.5 rounded-xl whitespace-nowrap">
                  {produtosFiltrados.length} itens encontrados
                </div>
                <div className="w-full md:w-64">
                  <input 
                    type="text"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    placeholder="Pesquisar por nome..."
                    className="w-full px-4 py-2.5 bg-sky-50/50 border-2 border-sky-200 rounded-xl text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none text-xs font-bold shadow-sm transition-all"
                  />
                </div>
              </div>
            </div>

            {produtosFiltrados.length === 0 ? (
              <div className="text-center py-20 bg-white border-2 border-sky-200 rounded-[2rem]">
                <span className="text-3xl mb-2 block">🔍</span>
                <p className="text-slate-800 font-bold text-sm">Nenhum produto encontrado</p>
                <p className="text-xs text-slate-400 mt-1">Tente buscar por outro termo ou cadastre um novo item acima.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {produtosFiltrados.map((produto) => (
                  <div key={produto.id} className="relative group transition-all duration-300 hover:-translate-y-1">
                    <div className="relative border-2 border-sky-200 rounded-[2rem] overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow">
                      <ProdutoCard 
                        nome={produto.nome}
                        preco={produto.preco}
                        descricao={produto.descricao}
                        imagem={produto.imagem}
                      />
                    </div>
                    <button 
                      onClick={() => handleExcluir(produto.id)}
                      className="absolute top-4 right-4 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all text-[11px] font-black flex items-center gap-1 z-20 border border-rose-400"
                      title="Excluir produto"
                    >
                      🗑️ Excluir
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}