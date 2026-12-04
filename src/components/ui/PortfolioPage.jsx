import React from 'react';
import { motion } from 'framer-motion';

const BRAND     = '#1a6bc1';
const BRAND_LT  = '#5aaee8';
const BRAND_DK  = '#155fa0';

/* ─── COMPANY LOGOS ─── */
const COMPANY_LOGOS = [
  { src: '/img/empresas/ED-removebg-preview.png',           alt: 'Empreender Dinheiro' },
  { src: '/img/empresas/camaráfm-removebg-preview.png',     alt: 'Câmara FM'           },
  { src: '/img/empresas/mediarfy-removebg-preview.png',     alt: 'Mediarfy'            },
  { src: '/img/empresas/rio_ave-removebg-preview.png',      alt: 'Rio Ave'             },
  { src: '/img/empresas/serasa-removebg-preview.png',       alt: 'Serasa'              },
];

/* ─── TOOL LOGOS ─── */
const TOOLS = [
  { src: '/img/ferramentas/Azure-Logo-removebg-preview.png',                             alt: 'Microsoft Azure' },
  { src: '/img/ferramentas/Microsoft-Power-BI-Symbol-removebg-preview.png',              alt: 'Power BI'        },
  { src: '/img/ferramentas/n8n-logo-removebg-preview.png',                               alt: 'N8N'             },
  { src: '/img/ferramentas/claude-ai-logo-d862-removebg-preview.png',                    alt: 'Claude AI'       },
  { src: '/img/ferramentas/meta-logo-transparent-free-png-removebg-preview.png',         alt: 'Meta'            },
  { src: '/img/ferramentas/R-removebg-preview.png',                                      alt: 'Google Cloud'   },
  { src: '/img/ferramentas/WhatsApp_Image_2026-04-23_at_13.22.46-removebg-preview (1).png', alt: 'AWS'         },
];

/* ─── SERVICE CARDS ─── */
const CARDS = [
  {
    title:   'Inteligência de Dados & BI',
    tagline: 'Transformamos dados brutos em decisões de alto impacto.',
    items: [
      'CRM Robustos + Dashboards Decisivos',
      'Tratamento de dados com arquitetura Medalhão',
      'Análises estratégicas para insights acionáveis',
      'Relatórios analíticos sob demanda',
    ],
  },
  {
    title:   'Automação & Integração',
    tagline: 'Conectamos sistemas. Eliminamos gargalos. Ganhamos tempo.',
    items: [
      'Automações via API com N8N',
      'Integração de Pagamento, CRM e ERP',
      'Sistemas de Agendamento, Suporte e Dados',
      'Landing Pages e plugins WordPress',
    ],
  },
  {
    title:   'Engenharia & Cloud',
    tagline: 'Infraestrutura sólida para operações que não podem parar.',
    items: [
      'Criação de App Mobile',
      'Servidores em Azure / AWS / Google Cloud',
      'Modernização de sistemas legados',
      'Segurança de aplicações internas',
    ],
  },
  {
    title:   'Estratégia & Gestão',
    tagline: 'Lemos o negócio. Mapeamos o caminho. Entregamos crescimento.',
    items: [
      'Leitura de negócio para escalabilidade',
      'Projetos com Metodologias Ágeis',
      'Análises SWOT/FOFA completas',
    ],
  },
];

/* ─── INDUSTRY SECTORS ─── */
const SECTORS = [
  { name: 'Imobiliário', impact: 'Pipelines digitais de alta conversão'    },
  { name: 'Comunicação', impact: 'Dados e automação para escala de mídia'  },
  { name: 'Alimentício', impact: 'Operações integradas do pedido à entrega' },
  { name: 'Fintech',     impact: 'Segurança, compliance e fluxo de caixa'  },
  { name: 'Clínica',     impact: 'CRM e agendamento com zero fricção'      },
];

/* ─── METRICS ─── */
const METRICS = [
  {
    value:    '+40%',
    label:    'Redução em custos operacionais',
    sub:      'Eliminando processos manuais e otimizando integrações entre sistemas.',
    category: 'Custo',
    color:    '#1a6bc1',
  },
  {
    value:    '-30%',
    label:    'Custo com infraestrutura',
    sub:      'Migração e gerenciamento inteligente de servidores Cloud.',
    category: 'Custo',
    color:    '#1a6bc1',
  },
  {
    value:    '+60%',
    label:    'Eficiência em processos internos',
    sub:      'Orquestração de dados e automação de ponta a ponta sem intervenção humana.',
    category: 'Eficiência',
    color:    '#0ea5e9',
  },
  {
    value:    '1.000h+',
    label:    'Horas manuais poupadas por ano',
    sub:      'Sistemas legados refatorados e rotinas automatizadas.',
    category: 'Eficiência',
    color:    '#0ea5e9',
  },
  {
    value:    '+25%',
    label:    'Aumento na conversão de leads',
    sub:      'Ecossistemas web rápidos e CRMs estruturados para decisão rápida.',
    category: 'Receita',
    color:    '#22c55e',
  },
  {
    value:    '10x',
    label:    'Decisões mais rápidas',
    sub:      'Tratamento de dados avançado e dashboards em tempo real.',
    category: 'Receita',
    color:    '#22c55e',
  },
];

/* ════════════════════════════════════════════════════════════
   HERO
════════════════════════════════════════════════════════════ */
function PortfolioHero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-[#0d1f3c] to-[#0d2d52]">
      {/* Decorative blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-[520px] h-[520px] rounded-full bg-[#1a6bc1]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-60px] w-[340px] h-[340px] rounded-full bg-[#5aaee8]/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 py-32 lg:py-40">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: BRAND_LT }}>
            Portfólio Técnico — Valenno
          </span>
        </motion.div>

        {/* Headline — compact */}
        <motion.h1
          initial={{ opacity: 0, y: 36, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-[28px] md:text-[40px] lg:text-[52px] xl:text-[62px] font-black text-white leading-[1.06] tracking-tight max-w-3xl"
        >
          Tudo que nosso{' '}
          <span className="relative inline-block" style={{ color: BRAND_LT }}>
            time já construiu.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
              className="absolute -bottom-2 left-0 w-full h-[3px] rounded-full origin-left"
              style={{ background: `linear-gradient(to right, ${BRAND}, ${BRAND_LT})` }}
            />
          </span>
        </motion.h1>

        {/* Subtitle — sem travessão */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 text-slate-300 text-lg md:text-xl font-light leading-relaxed max-w-xl"
        >
          Tecnologia, dados e infraestrutura entregues com precisão do código à geração de receita.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <motion.a
            href="#portfolio-cards"
            whileHover={{ scale: 1.04, backgroundColor: BRAND_DK }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-white text-sm font-bold tracking-wide shadow-xl"
            style={{ backgroundColor: BRAND, boxShadow: '0 8px 30px rgba(26,107,193,0.35)' }}
          >
            Ver o que entregamos
            <span className="group-hover:translate-x-1 transition-transform duration-300 opacity-70">→</span>
          </motion.a>

          <a
            href="#contact"
            className="text-sm text-slate-400 hover:text-white font-medium transition-colors flex items-center gap-1.5 group"
          >
            <span>Fale com nosso time</span>
            <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   TOOLS STRIP — enlarged, highlighted
════════════════════════════════════════════════════════════ */
function ToolsStrip() {
  return (
    <section className="relative bg-slate-900 border-y border-white/5 py-16 overflow-hidden">
      {/* glow blob behind icons */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[200px] rounded-full bg-[#1a6bc1]/10 blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-2"
          >
            <span className="w-6 h-[2px] rounded-full bg-[#1a6bc1]/60" />
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-slate-400">
              Stack técnico que utilizamos
            </p>
            <span className="w-6 h-[2px] rounded-full bg-[#1a6bc1]/60" />
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.1, y: -6 }}
              className="flex flex-col items-center gap-3 group cursor-default"
            >
              <div
                className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-2xl p-4 transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  boxShadow: '0 0 0 0 transparent',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(26,107,193,0.15)';
                  e.currentTarget.style.border = '1px solid rgba(26,107,193,0.5)';
                  e.currentTarget.style.boxShadow = '0 0 24px rgba(26,107,193,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.10)';
                  e.currentTarget.style.boxShadow = '0 0 0 0 transparent';
                }}
              >
                <img
                  src={tool.src}
                  alt={tool.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 group-hover:text-[#5aaee8] transition-colors">
                {tool.alt}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   METRICS — 6 KPIs com 3 categorias
════════════════════════════════════════════════════════════ */
const CATEGORY_META = {
  Custo:      { label: 'Redução de Custo',    accent: '#1a6bc1' },
  Eficiência: { label: 'Eficiência & Tempo',  accent: '#0ea5e9' },
  Receita:    { label: 'Vendas & Receita',     accent: '#22c55e' },
};

function MetricsSection() {
  const grouped = Object.keys(CATEGORY_META).map((cat) => ({
    ...CATEGORY_META[cat],
    cat,
    metrics: METRICS.filter((m) => m.category === cat),
  }));

  return (
    <section className="relative bg-gradient-to-b from-slate-950 to-[#0d1f3c] py-20 lg:py-28 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[300px] rounded-full bg-[#1a6bc1]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] rounded-full bg-[#22c55e]/8 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">

        {/* Header — compacto */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-3"
          >
            <span className="w-6 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: BRAND_LT }}>
              Resultados que já geramos
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-2xl md:text-3xl lg:text-[36px] font-black text-white leading-tight tracking-tight"
          >
            Números que{' '}
            <span style={{ color: BRAND_LT }}>falam por si.</span>
          </motion.h2>
        </div>

        {/* 3 category columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {grouped.map((group, gi) => (
            <motion.div
              key={group.cat}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="flex flex-col gap-4"
            >
              {/* Category pill */}
              <div
                className="self-start px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase mb-2"
                style={{ backgroundColor: `${group.accent}18`, color: group.accent, border: `1px solid ${group.accent}30` }}
              >
                {group.label}
              </div>

              {/* Metric cards */}
              {group.metrics.map((m, mi) => (
                <motion.div
                  key={mi}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: gi * 0.1 + mi * 0.08 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="relative rounded-2xl p-6 overflow-hidden group transition-[background-color,border-color,box-shadow] duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid rgba(255,255,255,0.08)`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${m.color}40`;
                    e.currentTarget.style.background = `${m.color}0d`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                >
                  {/* Left accent bar */}
                  <div
                    className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
                    style={{ backgroundColor: m.color }}
                  />

                  <div className="pl-4">
                    <span
                      className="block text-4xl md:text-5xl font-black leading-none mb-2"
                      style={{ color: m.color }}
                    >
                      {m.value}
                    </span>
                    <p className="text-white font-bold text-sm mb-2 leading-snug">
                      {m.label}
                    </p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {m.sub}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   SERVICE CARDS
════════════════════════════════════════════════════════════ */
function ServiceCards() {
  return (
    <section id="portfolio-cards" className="relative bg-slate-50 border-t border-gray-100 py-20 lg:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        <div className="mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND }}>
              Verticais de Atuação
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-black text-gray-900 leading-[1.05] tracking-tight"
          >
            O que nosso time{' '}
            <span style={{ color: BRAND }}>já executou.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CARDS.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
              className="group relative bg-white rounded-2xl p-8 lg:p-10 border border-gray-100 shadow-sm overflow-hidden cursor-pointer transition-[border-color,box-shadow] duration-500"
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#dbeafe';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(26,107,193,0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#f3f4f6';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
              }}
            >
              <span className="text-[11px] font-bold tracking-[0.2em] text-gray-300 group-hover:text-[#5aaee8] transition-colors mb-6 block">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2 group-hover:text-[#1a6bc1] transition-colors">
                {card.title}
              </h3>

              <p className="text-sm font-medium mb-6 leading-snug" style={{ color: `${BRAND}99` }}>
                {card.tagline}
              </p>

              <ul className="flex flex-col gap-2.5">
                {card.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-gray-500 text-sm">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: BRAND }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div
                className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out rounded-b-2xl"
                style={{ background: `linear-gradient(to right, ${BRAND}, ${BRAND_LT})` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   INDUSTRY SECTORS — dark, colorful, dynamic
════════════════════════════════════════════════════════════ */
const SECTOR_COLORS = ['#1a6bc1', '#0ea5e9', '#8b5cf6', '#f59e0b', '#22c55e'];

function IndustrySectors() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden" style={{ background: 'linear-gradient(160deg, #0f172a 0%, #0d1f3c 60%, #0f172a 100%)' }}>
      {/* Mesh glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#1a6bc1]/12 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#8b5cf6]/10 blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">

        {/* Header — centered */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: BRAND_LT }}>
              Histórico de atuação
            </span>
            <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: BRAND }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-black text-white leading-[1.05] tracking-tight"
          >
            Setores que{' '}
            <span style={{ color: BRAND_LT }}>já atuamos.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          >
            Cinco verticais entregues. Metodologia replicável para qualquer segmento.
          </motion.p>
        </div>

        {/* 5 sector cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {SECTORS.map((sector, i) => {
            const accent = SECTOR_COLORS[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative rounded-2xl px-6 py-8 flex flex-col items-center text-center gap-4 cursor-default overflow-hidden transition-[background-color,border-color,box-shadow] duration-300"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  backdropFilter: 'blur(12px)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${accent}12`;
                  e.currentTarget.style.border = `1px solid ${accent}40`;
                  e.currentTarget.style.boxShadow = `0 20px 48px ${accent}20`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div
                  className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-t-2xl"
                  style={{ background: `linear-gradient(to right, ${accent}, transparent)` }}
                />
                <p
                  className="text-base font-black tracking-[0.12em] uppercase transition-colors duration-300"
                  style={{ color: accent }}
                >
                  {sector.name}
                </p>
                <p className="text-sm font-semibold text-slate-300 leading-snug group-hover:text-white transition-colors">
                  {sector.impact}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── EXPANSION INTELLIGENCE BLOCK ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(90,174,232,0.18)',
          }}
        >
          {/* Glow accent top-right */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#5aaee8]/10 blur-[80px] pointer-events-none" />

          <div className="relative z-10 p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">

            {/* Left — headline */}
            <div className="flex-shrink-0 max-w-xs">
              <span
                className="block text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                style={{ color: BRAND_LT }}
              >
                Expansão inteligente
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                Adaptamos nossa{' '}
                <span style={{ color: BRAND_LT }}>stack para qualquer setor.</span>
              </h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Nossa metodologia é agnóstica de vertical. Se o negócio tem dados, processos e sistemas, a Valenno entrega.
              </p>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px self-stretch bg-white/10" />

            {/* Right — expertise tags */}
            <div className="flex-1">
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-slate-500 mb-5">
                Expertise técnica que nos permite ir além
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  'Arquitetura de Dados Escalável',
                  'Integração via API REST & Webhooks',
                  'Cloud Multi-Provider (Azure · AWS · GCP)',
                  'Automação de Processos com N8N & Python',
                  'CRM Personalizado para qualquer fluxo',
                  'Engenharia de Prompts & IA Aplicada',
                  'Dashboards e BI em tempo real',
                  'Segurança & Compliance de Aplicações',
                ].map((tag, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.3 + i * 0.05 }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 transition-[background-color,border-color,color] duration-300 cursor-default"
                    style={{
                      background: 'rgba(26,107,193,0.12)',
                      border: '1px solid rgba(26,107,193,0.25)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(26,107,193,0.25)';
                      e.currentTarget.style.color = '#fff';
                      e.currentTarget.style.borderColor = 'rgba(90,174,232,0.5)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(26,107,193,0.12)';
                      e.currentTarget.style.color = '';
                      e.currentTarget.style.borderColor = 'rgba(26,107,193,0.25)';
                    }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[#5aaee8] inline-block" />
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}



/* ════════════════════════════════════════════════════════════
   FINAL CTA BANNER
════════════════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0d1f3c] to-[#0d2d52] py-20 lg:py-28">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#1a6bc1]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#5aaee8]/10 blur-[90px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-[44px] font-black text-white leading-[1.15] tracking-tight"
          >
            Mais velocidade.{' '}
            <span style={{ color: BRAND_LT }}>Menos custo.</span>{' '}
            Maior margem de lucro.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-5 text-slate-300 text-base md:text-lg font-light leading-relaxed max-w-xl"
          >
            Fale com quem sabe transformar código e inteligência em resultado financeiro.
          </motion.p>
        </div>

        <motion.a
          href="https://wa.me/5581986625142?text=Ol%C3%A1%2C%20vim%20pelo%20portf%C3%B3lio%20da%20Valenno%20e%20quero%20iniciar%20uma%20conversa."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05, backgroundColor: BRAND_DK }}
          whileTap={{ scale: 0.97 }}
          className="group shrink-0 inline-flex items-center gap-3 px-9 py-5 rounded-full text-white font-bold text-sm tracking-wide shadow-2xl"
          style={{ backgroundColor: BRAND, boxShadow: '0 12px 40px rgba(26,107,193,0.45)' }}
        >
          Iniciar conversa agora
          <span className="group-hover:translate-x-1 transition-transform duration-300 opacity-70">→</span>
        </motion.a>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   COMPANIES CAROUSEL
════════════════════════════════════════════════════════════ */
function CompaniesCarousel() {
  const repeated = [...COMPANY_LOGOS, ...COMPANY_LOGOS, ...COMPANY_LOGOS, ...COMPANY_LOGOS];

  return (
    <div className="relative bg-white border-t border-gray-100 py-10 overflow-hidden">
      <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-gray-400 text-center mb-8">
        Empresas que já confiaram na Valenno
      </p>

      {/* Gradient masks */}
      <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex">
        <motion.div
          className="flex items-center gap-20 shrink-0"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          {repeated.map((logo, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center w-32 h-16 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-14 max-w-full w-auto object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   PAGE ASSEMBLY  —  ordem: Hero → Tools → Metrics → Cards → Sectors → CTA → Carousel
════════════════════════════════════════════════════════════ */
export default function PortfolioPage() {
  return (
    <div className="w-full">
      <PortfolioHero />
      <ToolsStrip />
      <MetricsSection />
      <ServiceCards />
      <IndustrySectors />
      <FinalCTA />
      <CompaniesCarousel />
    </div>
  );
}
