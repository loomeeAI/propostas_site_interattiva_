export type SegmentId = 'distribuicao' | 'industria'

export const segmentContent: Record<SegmentId, {
  label: string
  eyebrow: string
  text: string
  steps: string[]
}> = {
  distribuicao: {
    label: 'Distribuidoras',
    eyebrow: 'Do pedido à expedição',
    text: 'Estoque, compras, logística, margem e relacionamento comercial na mesma visão.',
    steps: ['Pedido', 'Estoque', 'Compras', 'Logística', 'Margem', 'Relacionamento'],
  },
  industria: {
    label: 'Indústrias',
    eyebrow: 'Da demanda à capacidade',
    text: 'Recursos, etapas, produção, custos e resultado acompanhados de forma integrada.',
    steps: ['Planejamento', 'Capacidade', 'Recursos', 'Produção', 'Custos', 'Resultado'],
  },
}

export type ModuleId = 'crm' | 'compras' | 'wms' | 'producao' | 'projetos' | 'financeiro' | 'fiscal'

export interface PlatformModule {
  id: ModuleId
  number: string
  category: string
  title: string
  description: string
  details: string[]
  image?: {
    src: string
    alt: string
    width: number
    height: number
  }
}

export const platformModules: PlatformModule[] = [
  {
    id: 'crm',
    number: '01',
    category: 'Comercial',
    title: 'CRM e vendas',
    description: 'Contatos, oportunidades, agenda, orçamentos, pedidos e acompanhamento do funil.',
    details: ['Relacionamento e agenda', 'Oportunidades e funil', 'Orçamentos e pedidos'],
    image: {
      src: '/assets/dashboards/crm-overview-sanitized.webp',
      alt: 'Painel de oportunidades CRM do Eligo com dados demonstrativos',
      width: 1889,
      height: 700,
    },
  },
  {
    id: 'compras',
    number: '02',
    category: 'Suprimentos',
    title: 'Compras e fornecedores',
    description: 'Necessidades de compra, cotações, pedidos, recebimentos e relacionamento com fornecedores.',
    details: ['Necessidades de compra', 'Cotações e pedidos', 'Recebimento e fornecedores'],
  },
  {
    id: 'wms',
    number: '03',
    category: 'Suprimentos',
    title: 'Estoque e WMS',
    description: 'Inventário, disponibilidade, lotes, endereçamento, separação e conferência.',
    details: ['Inventário e lotes', 'Disponibilidade e endereço', 'Separação e conferência'],
  },
  {
    id: 'producao',
    number: '04',
    category: 'Operação',
    title: 'Produção e serviços',
    description: 'Etapas, recursos, capacidade, execução, ordens de serviço e rastreabilidade.',
    details: ['Etapas e recursos', 'Capacidade e execução', 'Ordens e rastreabilidade'],
    image: {
      src: '/assets/dashboards/capacity-overview-sanitized.webp',
      alt: 'Dashboard de capacidade por equipamento do Eligo com dados demonstrativos',
      width: 1902,
      height: 613,
    },
  },
  {
    id: 'projetos',
    number: '05',
    category: 'Operação',
    title: 'Projetos e contratos',
    description: 'Atividades, recursos, horas, entregas, contratos e acompanhamento de compromissos.',
    details: ['Atividades e recursos', 'Horas e entregas', 'Contratos e compromissos'],
    image: {
      src: '/assets/dashboards/workflow-overview-sanitized.webp',
      alt: 'Exemplo de workflow operacional configurável no Eligo com dados demonstrativos',
      width: 1899,
      height: 575,
    },
  },
  {
    id: 'financeiro',
    number: '06',
    category: 'Gestão',
    title: 'Financeiro e DRE',
    description: 'Contas, fluxo de caixa, conciliações, margens, despesas e resultado gerencial.',
    details: ['Contas e conciliações', 'Fluxo de caixa', 'Margens e resultado'],
    image: {
      src: '/assets/dashboards/dre-overview-sanitized.webp',
      alt: 'Demonstrativo de Resultado DRE do Eligo com dados demonstrativos',
      width: 1892,
      height: 809,
    },
  },
  {
    id: 'fiscal',
    number: '07',
    category: 'Gestão',
    title: 'Fiscal e integrações',
    description: 'Documentos fiscais e conexão com e-commerce, marketplaces e sistemas externos por escopo.',
    details: ['Documentos fiscais', 'E-commerce e marketplaces', 'Sistemas externos por escopo'],
  },
]

export const implementationSteps = [
  {
    number: '01',
    title: 'Diagnóstico',
    text: 'Mapeamento das prioridades, dos processos críticos, das responsabilidades e dos indicadores que orientam o projeto.',
  },
  {
    number: '02',
    title: 'Configuração',
    text: 'Parametrização de regras, acessos, fluxos, integrações e painéis de acordo com o escopo validado.',
  },
  {
    number: '03',
    title: 'Preparação',
    text: 'Validação dos fluxos configurados e capacitação das equipes para o uso consistente da solução.',
  },
  {
    number: '04',
    title: 'Entrada em operação',
    text: 'Acompanhamento dos primeiros ciclos de uso, com atenção aos pontos críticos da transição.',
  },
  {
    number: '05',
    title: 'Evolução',
    text: 'Melhorias e ampliações priorizadas conforme o amadurecimento do uso e os novos objetivos do negócio.',
  },
]

export const clients = [
  { id: 'gaucha', src: '/assets/clients/gaucha.png', alt: 'Gaúcha Distribuidora de Informática', width: 342, height: 137, opticalWidth: 184, opticalHeight: 68 },
  { id: 'posfrio', src: '/assets/clients/posfrio.png', alt: 'POSFRIO', width: 477, height: 89, opticalWidth: 202, opticalHeight: 54 },
  { id: 'titanium', src: '/assets/clients/titanium.png', alt: 'Titanium Distribuidora de Autopeças', width: 190, height: 94, opticalWidth: 164, opticalHeight: 60 },
  { id: 'togni', src: '/assets/clients/togni.png', alt: 'Togni Auto Peças', width: 225, height: 140, opticalWidth: 158, opticalHeight: 66 },
  { id: 'ctr', src: '/assets/clients/ctr.png', alt: 'CTR Componentes', width: 300, height: 116, opticalWidth: 180, opticalHeight: 62 },
  { id: 'mercarol', src: '/assets/clients/mercarol.png', alt: 'Mercarol Rolamentos', width: 212, height: 135, opticalWidth: 148, opticalHeight: 66 },
  { id: 'vedasinos', src: '/assets/clients/vedasinos.png', alt: 'Vedasinos', width: 165, height: 151, opticalWidth: 96, opticalHeight: 76 },
  { id: 'stw', src: '/assets/clients/stw.png', alt: 'STW', width: 205, height: 67, opticalWidth: 164, opticalHeight: 54 },
  { id: 'safepark', src: '/assets/clients/safepark.png', alt: 'SafePark', width: 160, height: 160, opticalWidth: 78, opticalHeight: 78 },
  { id: 'fgf', src: '/assets/clients/fgf.png', alt: 'FGF', width: 141, height: 181, opticalWidth: 74, opticalHeight: 84 },
  { id: 'provincia', src: '/assets/clients/provincia.png', alt: 'Província', width: 148, height: 180, opticalWidth: 72, opticalHeight: 86 },
  { id: 'raizler', src: '/assets/clients/raizler.png', alt: 'Raizler', width: 500, height: 127, opticalWidth: 184, opticalHeight: 50, darkBase: true },
]
