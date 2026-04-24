import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Tag, TrendingUp, Newspaper, ExternalLink, AlertCircle, RefreshCw } from 'lucide-react';

const BRAND = '#1a6bc1';
const BRAND_DARK = '#155fa0';

// ─── Categoria → cor ────────────────────────────────────────────────────────
const CATEGORIA_COLORS = {
  'Gestão':              { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  'Ferramentas':         { bg: '#faf5ff', text: '#7c3aed', border: '#ddd6fe' },
  'Desenvolvimento':     { bg: '#ecfeff', text: '#0e7490', border: '#a5f3fc' },
  'Financeiro':          { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  'Mercado/Economia':    { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
  'Empreendedorismo':    { bg: '#fff1f2', text: '#be123c', border: '#fecdd3' },
  'Outros Negócios':     { bg: '#f8fafc', text: '#475569', border: '#e2e8f0' },
};

function getCatStyle(cat) {
  return CATEGORIA_COLORS[cat] || CATEGORIA_COLORS['Outros Negócios'];
}

// ─── Formata data ISO para pt-BR ───────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return iso;
  }
}

// ─── Skeleton loader ────────────────────────────────────────────────────────
function SkeletonCard({ large = false }) {
  return (
    <div className={`animate-pulse bg-white rounded-2xl border border-gray-100 shadow-sm ${large ? 'p-8 lg:p-10' : 'p-6'}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-5 w-24 bg-gray-100 rounded-full" />
        <div className="h-4 w-16 bg-gray-100 rounded-full" />
      </div>
      <div className={`h-6 bg-gray-100 rounded-lg mb-3 ${large ? 'w-4/5' : 'w-full'}`} />
      {large && <div className="h-6 bg-gray-100 rounded-lg mb-6 w-3/5" />}
      {large
        ? <>
            <div className="h-4 bg-gray-100 rounded mb-2 w-full" />
            <div className="h-4 bg-gray-100 rounded mb-2 w-5/6" />
            <div className="h-4 bg-gray-100 rounded w-4/6" />
          </>
        : <div className="h-4 bg-gray-100 rounded w-full" />
      }
    </div>
  );
}

// ─── Card de DESTAQUE (grande) ──────────────────────────────────────────────
function FeaturedCard({ noticia, index }) {
  const catStyle = getCatStyle(noticia.categoria);
  const texto = noticia.texto_final || noticia.texto || '';
  const resumo = texto.length > 260 ? texto.substring(0, 260).trimEnd() + '…' : texto;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer transition-all duration-500"
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = '#bfdbfe';
        e.currentTarget.style.boxShadow = '0 24px 50px rgba(26,107,193,0.10)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '#f3f4f6';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Top brand accent */}
      <div className="h-[3px] w-full" style={{ background: `linear-gradient(to right, ${BRAND}, #5aaee8)` }} />

      <div className="p-8 lg:p-10">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          {/* Destaque badge */}
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-[0.18em] uppercase text-white"
            style={{ backgroundColor: BRAND }}
          >
            <TrendingUp className="w-3 h-3" />
            DESTAQUE
          </span>

          {/* Categoria */}
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border"
            style={{ backgroundColor: catStyle.bg, color: catStyle.text, borderColor: catStyle.border }}
          >
            <Tag className="w-3 h-3" />
            {noticia.categoria}
          </span>

          {/* Data */}
          <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium ml-auto">
            <Calendar className="w-3 h-3" />
            {formatDate(noticia.coletado_em || noticia.data)}
          </span>
        </div>

        {/* Título */}
        <h2 className="text-xl md:text-2xl lg:text-[26px] font-black text-gray-900 leading-snug mb-4 transition-colors duration-300 group-hover:text-[#1a6bc1]">
          {noticia.titulo_traduzido || noticia.titulo}
        </h2>

        {/* Resumo */}
        <p className="text-gray-500 text-sm md:text-base leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
          {resumo}
        </p>

        {/* Score + Link */}
        <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100">
          {noticia.score_relevancia != null && (
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-4 rounded-full transition-all"
                    style={{
                      backgroundColor: i < Math.round((noticia.score_relevancia / 10) * 5)
                        ? BRAND
                        : '#e5e7eb',
                    }}
                  />
                ))}
              </div>
              <span className="text-[11px] text-gray-400 font-medium">
                Score {parseFloat(noticia.score_relevancia).toFixed(1)}/10
              </span>
            </div>
          )}

          {noticia.url && (
            <a
              href={noticia.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase transition-colors"
              style={{ color: BRAND }}
              onMouseEnter={e => e.currentTarget.style.color = BRAND_DARK}
              onMouseLeave={e => e.currentTarget.style.color = BRAND}
              onClick={e => e.stopPropagation()}
            >
              Ver fonte <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Card COMUM (compacto) ──────────────────────────────────────────────────
function NewsCard({ noticia, index }) {
  const catStyle = getCatStyle(noticia.categoria);
  const texto = noticia.texto_final || noticia.texto || '';
  const resumo = texto.length > 140 ? texto.substring(0, 140).trimEnd() + '…' : texto;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer flex flex-col transition-all duration-500"
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = '#bfdbfe';
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(26,107,193,0.09)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '#f3f4f6';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Bottom brand bar on hover */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ background: `linear-gradient(to right, ${BRAND}, #5aaee8)` }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-[0.14em] uppercase border"
            style={{ backgroundColor: catStyle.bg, color: catStyle.text, borderColor: catStyle.border }}
          >
            {noticia.categoria}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium ml-auto">
            <Calendar className="w-2.5 h-2.5" />
            {formatDate(noticia.coletado_em || noticia.data)}
          </span>
        </div>

        {/* Título */}
        <h3 className="text-base font-bold text-gray-900 leading-snug mb-3 flex-1 transition-colors duration-300 group-hover:text-[#1a6bc1]">
          {noticia.titulo_traduzido || noticia.titulo}
        </h3>

        {/* Resumo */}
        <p className="text-gray-400 text-xs leading-relaxed mb-4 group-hover:text-gray-600 transition-colors">
          {resumo}
        </p>

        {/* Link */}
        {noticia.url && (
          <a
            href={noticia.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide uppercase mt-auto transition-colors"
            style={{ color: BRAND }}
            onMouseEnter={e => e.currentTarget.style.color = BRAND_DARK}
            onMouseLeave={e => e.currentTarget.style.color = BRAND}
          >
            Ler fonte <ExternalLink className="w-2.5 h-2.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

// ─── Empty State ────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: '#eff6ff' }}
      >
        <Newspaper className="w-8 h-8" style={{ color: BRAND }} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhuma notícia encontrada</h3>
      <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
        As notícias serão atualizadas automaticamente pelo sistema às 05:00, 11:50 e 17:00.
      </p>
    </motion.div>
  );
}

// ─── Error State ────────────────────────────────────────────────────────────
function ErrorState({ onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-red-50">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Erro ao carregar notícias</h3>
      <p className="text-gray-500 text-sm max-w-xs leading-relaxed mb-6">
        Não foi possível carregar as notícias. Isso pode ser o feed ainda não foi gerado pelo bot.
      </p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all"
        style={{ backgroundColor: BRAND }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = BRAND_DARK}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = BRAND}
      >
        <RefreshCw className="w-4 h-4" />
        Tentar novamente
      </button>
    </motion.div>
  );
}

// ─── Pill de filtro ─────────────────────────────────────────────────────────
function FilterPill({ label, active, count, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase border transition-all duration-300"
      style={
        active
          ? { backgroundColor: BRAND, color: '#fff', borderColor: BRAND }
          : { backgroundColor: '#fff', color: '#6b7280', borderColor: '#e5e7eb' }
      }
      onMouseEnter={e => {
        if (!active) {
          e.currentTarget.style.borderColor = BRAND;
          e.currentTarget.style.color = BRAND;
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          e.currentTarget.style.borderColor = '#e5e7eb';
          e.currentTarget.style.color = '#6b7280';
        }
      }}
    >
      {label}
      {count != null && (
        <span
          className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
          style={
            active
              ? { backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }
              : { backgroundColor: '#f1f5f9', color: '#94a3b8' }
          }
        >
          {count}
        </span>
      )}
    </motion.button>
  );
}

// ─── Página Principal ────────────────────────────────────────────────────────
export default function NoticiasPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`/noticias.json?v=${retryKey}`)
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(json => { setData(json); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [retryKey]);

  // Agrega todas notícias + contagem por categoria
  const todasNoticias = useMemo(() => {
    if (!data) return [];
    return [...(data.destaques || []), ...(data.comuns || [])];
  }, [data]);

  const categorias = useMemo(() => {
    const counts = {};
    todasNoticias.forEach(n => {
      const cat = n.categoria || 'Outros Negócios';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [todasNoticias]);

  // Filtra notícias conforme categoria selecionada
  const destaquesFiltrados = useMemo(() => {
    const dd = data?.destaques || [];
    if (categoriaAtiva === 'Todas') return dd;
    return dd.filter(n => n.categoria === categoriaAtiva);
  }, [data, categoriaAtiva]);

  const comunsFiltrados = useMemo(() => {
    const cc = data?.comuns || [];
    if (categoriaAtiva === 'Todas') return cc;
    return cc.filter(n => n.categoria === categoriaAtiva);
  }, [data, categoriaAtiva]);

  return (
    <div className="relative min-h-screen bg-slate-50">

      {/* ─── Hero strip ─────────────────────────────────────────────────── */}
      <section className="relative bg-white border-b border-gray-100 overflow-hidden">
        {/* Subtle brand gradient bg */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ background: `radial-gradient(ellipse at 20% 50%, ${BRAND} 0%, transparent 70%)` }}
        />

        <div className="relative container mx-auto px-6 md:px-12 lg:px-20 pt-36 pb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>
              Inteligência de Mercado
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight mb-5"
          >
            Notícias{' '}
            <span style={{ color: BRAND }}>B2B.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-xl"
          >
            Curadoria automatizada de notícias de negócios, tecnologia e mercado, processadas por IA e atualizadas três vezes ao dia.
          </motion.p>

          {/* Timestamps */}
          {data?.gerado_em && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-2 mt-5 text-[11px] text-gray-400 font-medium"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Última atualização: {formatDate(data.gerado_em)} · {data.total || 0} notícias disponíveis
            </motion.div>
          )}
        </div>
      </section>

      {/* ─── Filtros ─────────────────────────────────────────────────────── */}
      {!loading && !error && categorias.length > 0 && (
        <section className="bg-white border-b border-gray-100 sticky top-[73px] z-30 backdrop-blur-md bg-white/90">
          <div className="container mx-auto px-6 md:px-12 lg:px-20 py-4">
            <div className="flex flex-wrap gap-2">
              <FilterPill
                label="Todas"
                count={todasNoticias.length}
                active={categoriaAtiva === 'Todas'}
                onClick={() => setCategoriaAtiva('Todas')}
              />
              {categorias.map(([cat, count]) => (
                <FilterPill
                  key={cat}
                  label={cat}
                  count={count}
                  active={categoriaAtiva === cat}
                  onClick={() => setCategoriaAtiva(cat)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Conteúdo Principal ──────────────────────────────────────────── */}
      <main className="container mx-auto px-6 md:px-12 lg:px-20 py-16">

        {/* Loading */}
        {loading && (
          <div className="space-y-12">
            <div>
              <div className="h-5 w-40 bg-gray-100 rounded animate-pulse mb-6" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SkeletonCard large />
                <SkeletonCard large />
              </div>
            </div>
            <div>
              <div className="h-5 w-32 bg-gray-100 rounded animate-pulse mb-6" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && <ErrorState onRetry={() => setRetryKey(k => k + 1)} />}

        {/* Dados */}
        {!loading && !error && (
          <AnimatePresence mode="wait">
            {destaquesFiltrados.length === 0 && comunsFiltrados.length === 0 ? (
              <EmptyState key="empty" />
            ) : (
              <motion.div
                key={categoriaAtiva}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* ── Destaques ── */}
                {destaquesFiltrados.length > 0 && (
                  <section className="mb-16">
                    <motion.div
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 mb-8"
                    >
                      <span className="w-6 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
                      <h2 className="text-[11px] font-black tracking-[0.2em] uppercase" style={{ color: BRAND }}>
                        Destaques
                      </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {destaquesFiltrados.map((n, i) => (
                        <FeaturedCard key={n.id || i} noticia={n} index={i} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Divider */}
                {destaquesFiltrados.length > 0 && comunsFiltrados.length > 0 && (
                  <div className="border-t border-gray-100 mb-16" />
                )}

                {/* ── Notícias Comuns ── */}
                {comunsFiltrados.length > 0 && (
                  <section>
                    <motion.div
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 mb-8"
                    >
                      <span className="w-6 h-[2px] rounded-full bg-gray-300" />
                      <h2 className="text-[11px] font-black tracking-[0.2em] uppercase text-gray-400">
                        Mais Notícias
                      </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {comunsFiltrados.map((n, i) => (
                        <NewsCard key={n.id || i} noticia={n} index={i} />
                      ))}
                    </div>
                  </section>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
