export type DashboardId = 'vendas' | 'crm' | 'capacidade' | 'dre'

export interface Dashboard {
  id: DashboardId
  label: string
  eyebrow: string
  title: string
  caption: string
  src: string
  alt: string
  width: number
  height: number
}

export const dashboards: Dashboard[] = [
  {
    id: 'vendas',
    label: 'Vendas',
    eyebrow: 'Comercial + operação',
    title: 'Do pedido à execução',
    caption: 'Negociação, aprovação e etapas operacionais acompanhadas no mesmo painel.',
    src: '/assets/dashboards/sales-overview-sanitized.webp',
    alt: 'Dashboard de vendas e fluxo operacional do Eligo com dados demonstrativos',
    width: 1900,
    height: 674,
  },
  {
    id: 'crm',
    label: 'CRM',
    eyebrow: 'CRM + relacionamento',
    title: 'Pipeline e oportunidades',
    caption: 'Funil, valores, conversão e prioridades comerciais em uma única visão.',
    src: '/assets/dashboards/crm-overview-sanitized.webp',
    alt: 'Painel de oportunidades CRM do Eligo com dados demonstrativos',
    width: 1889,
    height: 700,
  },
  {
    id: 'capacidade',
    label: 'Capacidade',
    eyebrow: 'Capacidade + recursos',
    title: 'Planejamento da operação',
    caption: 'Disponibilidade, carga e pendências para antecipar gargalos de recursos.',
    src: '/assets/dashboards/capacity-overview-sanitized.webp',
    alt: 'Dashboard de capacidade por equipamento do Eligo com dados demonstrativos',
    width: 1902,
    height: 613,
  },
  {
    id: 'dre',
    label: 'DRE',
    eyebrow: 'Financeiro + gestão',
    title: 'Resultado gerencial',
    caption: 'Receita, margem, despesas e resultado consolidados por período.',
    src: '/assets/dashboards/dre-overview-sanitized.webp',
    alt: 'Demonstrativo de Resultado DRE do Eligo com dados demonstrativos',
    width: 1892,
    height: 809,
  },
]
