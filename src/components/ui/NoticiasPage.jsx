/**
 * NoticiasPage.jsx
 * Busca notícias da API do bot e exibe com filtro por região + paginação.
 *
 * ⚠️  Troque API_BASE pela URL pública da instância do bot no Oracle Cloud.
 *     Ex: "http://168.138.233.244:8000"  (IP público da instância do bot)
 */

import React, { useState, useEffect, useCallback } from "react";

const API_BASE = "";

const REGIOES_LABEL = {
  "Brasil": "🇧🇷 Brasil",
  "América do Norte": "🇺🇸 América do Norte",
  "América Latina": "🌎 América Latina",
  "Europa": "🇪🇺 Europa",
  "Ásia": "🌏 Ásia",
  "África": "🌍 África",
};
  "América do Norte": "🇺🇸 América do Norte",
  "América Latina": "🌎 América Latina",
  "Europa": "🇪🇺 Europa",
  "Ásia": "🌏 Ásia",
  "África": "🌍 África",
};

export default function NoticiasPage() {
  const [noticias, setNoticias]     = useState([]);
  const [regioes, setRegioes]       = useState([]);
  const [regiaoAtiva, setRegiaoAtiva] = useState(null);
  const [pagina, setPagina]         = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [loading, setLoading]       = useState(true);
  const [erro, setErro]             = useState(null);

  // Busca regiões disponíveis uma única vez
  useEffect(() => {
    fetch(`${API_BASE}/api/regioes`)
      .then((r) => r.json())
      .then((data) => setRegioes(data.regioes || []))
      .catch(() => {});
  }, []);

  // Busca notícias sempre que muda página ou filtro
  const buscarNoticias = useCallback(() => {
    setLoading(true);
    setErro(null);

    const params = new URLSearchParams({ pagina, por_pagina: 12 });
    if (regiaoAtiva) params.set("regiao", regiaoAtiva);

    fetch(`${API_BASE}/api/noticias?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setNoticias(data.noticias || []);
        setTotalPaginas(data.paginas || 1);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setLoading(false));
  }, [pagina, regiaoAtiva]);

  useEffect(() => {
    buscarNoticias();
  }, [buscarNoticias]);

  // Reseta página ao trocar filtro
  const trocarRegiao = (regiao) => {
    setRegiaoAtiva(regiao === regiaoAtiva ? null : regiao);
    setPagina(1);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Cabeçalho */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Notícias Globais</h1>
        <p className="text-slate-500 text-lg">
          Curadoria automática de negócios e inovação ao redor do mundo.
        </p>
      </div>

      {/* Filtros por região */}
      {regioes.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => trocarRegiao(null)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
              !regiaoAtiva
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
            }`}
          >
            Todas
          </button>
          {regioes.map((r) => (
            <button
              key={r}
              onClick={() => trocarRegiao(r)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                regiaoAtiva === r
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
              }`}
            >
              {REGIOES_LABEL[r] || r}
            </button>
          ))}
        </div>
      )}

      {/* Estado: loading */}
      {loading && (
        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-white/60 border border-slate-200 overflow-hidden animate-pulse">
              <div className="w-full aspect-[2/1] bg-slate-200" />
              <div className="p-6 sm:p-8 space-y-4">
                <div className="h-4 bg-slate-200 rounded w-1/4" />
                <div className="h-8 bg-slate-200 rounded w-full" />
                <div className="h-20 bg-slate-200 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Estado: erro */}
      {!loading && erro && (
        <div className="text-center py-20">
          <p className="text-slate-500 text-lg mb-4">Não foi possível carregar as notícias.</p>
          <p className="text-slate-400 text-sm font-mono">{erro}</p>
          <button
            onClick={buscarNoticias}
            className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-full text-sm hover:bg-slate-700 transition"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Estado: sem notícias */}
      {!loading && !erro && noticias.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-500 text-lg">Nenhuma notícia encontrada.</p>
        </div>
      )}

      {/* Grid de notícias */}
      {!loading && !erro && noticias.length > 0 && (
        <>
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            {noticias.map((n) => (
              <a
                key={n.id}
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 transition-all duration-300 flex flex-col"
              >
                {/* Imagem */}
                {n.image_url ? (
                  <div className="w-full aspect-[2/1] overflow-hidden bg-slate-100 relative">
                    <img
                      src={n.image_url}
                      alt={n.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.parentElement.style.display = "none"; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ) : (
                  <div className="w-full h-4 bg-gradient-to-r from-blue-600 to-indigo-700">
                  </div>
                )}

                {/* Conteúdo */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  {/* Região + data */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {n.categoria || REGIOES_LABEL[n.regiao] || n.regiao}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-semibold text-slate-400">
                      {n.data_publicacao ? n.data_publicacao.split('-').reverse().join('/') : ''}
                    </span>
                  </div>

                  {/* Título */}
                  <h2 className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-snug mb-4 group-hover:text-blue-600 transition-colors">
                    {n.titulo_traduzido || n.titulo}
                  </h2>

                  {/* Texto Final Processado pela IA */}
                  {n.texto_final && (
                    <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 whitespace-pre-wrap">
                      {n.texto_final}
                    </p>
                  )}

                  {/* Rodapé do Card */}
                  <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-slate-400 text-sm font-medium">
                      {n.author_credit ? `Por ${n.author_credit}` : ''}
                    </span>
                    <span className="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Ler na íntegra &rarr;
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Paginação */}
          {totalPaginas > 1 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              <button
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
                className="px-5 py-2 rounded-full border border-slate-300 text-sm text-slate-700 hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                ← Anterior
              </button>
              <span className="text-sm text-slate-500">
                Página {pagina} de {totalPaginas}
              </span>
              <button
                onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
                className="px-5 py-2 rounded-full border border-slate-300 text-sm text-slate-700 hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                Próxima →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
