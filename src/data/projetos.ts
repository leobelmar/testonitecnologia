import type { LucideIcon } from 'lucide-react';
import { Building2, LayoutGrid, Users, Wallet } from 'lucide-react';
import scpoker from '@/assets/projetos/scpoker.jpg.asset.json';
import fastchef from '@/assets/projetos/fastchef.jpg.asset.json';
import rumo from '@/assets/projetos/rumo.jpg.asset.json';
import edi from '@/assets/projetos/edi.jpg.asset.json';
import barco from '@/assets/projetos/barco.jpg.asset.json';
import sofortes from '@/assets/projetos/sofortes.jpg.asset.json';
import a4 from '@/assets/projetos/a4.jpg.asset.json';

export interface Projeto {
  nome: string;
  segmento: string;
  resumo: string;
  entregas: string[];
  imagem?: string;
  icone?: LucideIcon;
  link?: { url: string; label: string };
}

export interface GrupoProjetos {
  id: string;
  titulo: string;
  descricao: string;
  projetos: Projeto[];
}

export const gruposProjetos: GrupoProjetos[] = [
  {
    id: 'sistemas',
    titulo: 'Sistemas completos',
    descricao: 'Produtos criados do zero, em uso no dia a dia de empresas reais.',
    projetos: [
      {
        nome: 'SC Poker',
        segmento: 'Clubes de poker',
        resumo:
          'Plataforma completa para a gestão, a operação e o controle de clubes de poker, usada todos os dias por clubes reais.',
        entregas: [
          'Gestão de clubes, torneios, home games e mesas de cash',
          'Caixa, comandas dos jogadores, crédito e fechamento',
          'Ranking, jackpot, fila de espera na TV e portal do jogador',
          'Relatórios, auditoria e perfis de acesso por função',
        ],
        imagem: scpoker.url,
        link: { url: 'https://scpoker.com.br', label: 'scpoker.com.br' },
      },
      {
        nome: 'FastChef',
        segmento: 'Restaurantes, bares e cozinhas',
        resumo:
          'Compras, validade e estoque conectados para tirar o improviso da rotina da cozinha e evitar desperdício.',
        entregas: [
          'Etiquetas de validade com QR code a partir da produção',
          'Estoque separado por setor e baixa de produtos',
          'Solicitações de compra e orçamentos por fornecedor',
          'Programa para Windows que conecta as impressoras de etiqueta',
        ],
        imagem: fastchef.url,
        link: { url: 'https://fastchef.app', label: 'fastchef.app' },
      },
      {
        nome: 'Rumo',
        segmento: 'Gestão de tarefas para empresas',
        resumo:
          'Todo mundo sabendo o que está sendo feito, por quem e até quando, em todos os setores da empresa.',
        entregas: [
          'Tarefas com responsável, prazo, prioridade e quem pediu',
          'Organização por setor e painel geral para a gestão',
          'Rotinas diárias, semanais e mensais que voltam sozinhas',
          'Aprovações de compras e relatórios para os sócios',
        ],
        imagem: rumo.url,
      },
      {
        nome: 'Livro Caixa SC',
        segmento: 'Financeiro para empresas',
        resumo:
          'Controle financeiro para uma ou várias empresas, do lançamento do dia ao fluxo de caixa projetado.',
        entregas: [
          'Lançamentos, contas a pagar e contas a receber',
          'Baixas parciais com juros, multas e encargos separados',
          'Importação de boletos e de notas fiscais em XML',
          'Fluxo de caixa projetado e relatórios consolidados',
        ],
        icone: Wallet,
      },
      {
        nome: 'Six Hub',
        segmento: 'Central de sistemas por assinatura',
        resumo:
          'Uma só conta para contratar, pagar e abrir todos os sistemas da empresa com um clique.',
        entregas: [
          'Catálogo de sistemas com planos e licenças por empresa',
          'Cobrança automática e liberação ao confirmar o pagamento',
          'Convites de usuários e controle de quem acessa o quê',
          'Painel de administração de empresas e assinaturas',
        ],
        icone: LayoutGrid,
      },
    ],
  },
  {
    id: 'sob-medida',
    titulo: 'Sob medida para clientes',
    descricao: 'Sistemas desenhados em cima da operação de cada cliente.',
    projetos: [
      {
        nome: 'Grupo de Elite',
        segmento: 'Comunidade privada de empresários e investidores',
        resumo:
          'Site institucional e plataforma de gestão que conectam os membros e organizam a rotina de uma comunidade empresarial privada.',
        entregas: [
          'Site com a identidade, os valores e a proposta da comunidade',
          'Área dos membros com calendário, avisos e documentos',
          'Gestão de membros, reuniões e votações',
          'Controle de mensalidades e cobranças por Pix',
        ],
        icone: Users,
      },
      {
        nome: 'Elevare ERP',
        segmento: 'Gestão integrada de empresas de elevadores',
        resumo:
          'Sistema que reúne obras, compras, estoque, manutenção e financeiro para acompanhar a operação da empresa em um só lugar.',
        entregas: [
          'Gestão de obras e elevadores com tarefas por fase',
          'Compras com cronograma e controle de estoque e peças',
          'Manutenção com ordens de serviço e atendimentos recorrentes',
          'Financeiro, contratos, garantias e relatórios de obras',
        ],
        icone: Building2,
      },
      {
        nome: 'EDI Serviços Temporários',
        segmento: 'Mão de obra temporária',
        resumo:
          'Site institucional e plataforma completa para gerir prestadores, vagas, escala e presença em indústrias e supermercados.',
        entregas: [
          'Pedidos dos clientes, vagas e montagem da escala',
          'Aplicativo do prestador com check-in e check-out por GPS',
          'Contratos digitais com aceite por link e avaliações',
          'Portal do cliente, pagamentos, ocorrências e relatórios',
        ],
        imagem: edi.url,
        link: { url: 'https://editemporarios.com.br', label: 'editemporarios.com.br' },
      },
      {
        nome: 'A4 Elevadores — Gestão de Serviços',
        segmento: 'Instalação e manutenção de elevadores',
        resumo:
          'Da ordem de venda até a execução: material, almoxarifado, agenda dos técnicos e obras em um só lugar.',
        entregas: [
          'Importação da venda em PDF, lida por inteligência artificial',
          'Controle de materiais, compras e almoxarifado',
          'Programação dos técnicos e quadro de serviços na TV',
          'Gestão de obras por fases, com vistoria e termo de entrega',
        ],
        imagem: a4.url,
      },
      {
        nome: 'Náutica Experience',
        segmento: 'Aluguel de embarcações',
        resumo:
          'Plataforma que conecta clientes e proprietários para o aluguel de lanchas e iates no litoral de Santa Catarina.',
        entregas: [
          'Busca por cidade, data, pessoas e tipo de embarcação',
          'Página de cada embarcação com reserva online',
          'Painel do proprietário, parceiros e anúncios de venda',
          'Financeiro com comissões, repasses e fluxo de caixa',
        ],
        imagem: barco.url,
      },
    ],
  },
  {
    id: 'sites',
    titulo: 'Sites',
    descricao: 'Sites com identidade própria, feitos para apresentar e converter.',
    projetos: [
      {
        nome: 'Feirinos dos Só os Fortes',
        segmento: 'Site de confraria',
        resumo:
          'Site que apresenta a história e os valores do grupo e organiza a entrada de novos membros e os eventos.',
        entregas: [
          'Site institucional com identidade visual própria',
          'Solicitação de convite para novos membros',
          'Confirmação de presença em eventos, com acompanhantes',
          'Área de gestão e cobrança para a organização',
        ],
        imagem: sofortes.url,
        link: { url: 'https://soosfortes.com', label: 'soosfortes.com' },
      },
    ],
  },
];
