import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Droplets,
  Edit3,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Leaf,
  Plus,
  Save,
  Sun,
  Thermometer,
  Trash2,
  Upload,
  Video,
  X
} from 'lucide-react';
import { API, api } from './client';
import type { AccountUser } from '@hortobots/shared/permissions';

export type SeasonMediaKind = 'image' | 'video' | 'pdf';

export interface SeasonAttachment {
  id: string;
  name: string;
  kind: SeasonMediaKind;
  mime: string;
  url: string;
  path?: string;
  uploadedAt: string;
}

export interface SeasonArticleSection {
  id: string;
  title: string;
  category: 'projeto' | 'conscientizacao' | 'jatai' | 'metodologia' | 'resultados';
  status: 'completo' | 'em_aberto';
  body: string;
  openNote?: string;
  updatedAt: string;
  attachments: SeasonAttachment[];
}

export interface SeasonProjectTest {
  id: string;
  date: string;
  time?: string;
  appearanceTimes?: string;
  title: string;
  description: string;
  weather: string;
  temperatureC: number | null;
  humidityPct: number | null;
  windKmh: number | null;
  buzzerActive: boolean | null;
  frequencyHz: number | null;
  beeAppearances: number | null;
  beeAppearancesBuzzerOn?: number | null;
  beeAppearancesBuzzerOff?: number | null;
  notes: string;
  attachments: SeasonAttachment[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeasonProjectData {
  version: number;
  updatedAt: string;
  updatedBy: string;
  article: {
    title: string;
    subtitle: string;
    summary: string;
    sections: SeasonArticleSection[];
  };
  tests: SeasonProjectTest[];
}

function resolveMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  return `${API}${url.startsWith('/') ? '' : '/'}${url}`;
}

const DEFAULT_SEASON_PROJECT_NOW = '2026-12-12T17:00:00.000Z';

const DEFAULT_SEASON_PROJECT: SeasonProjectData = {
  version: 2,
  updatedAt: DEFAULT_SEASON_PROJECT_NOW,
  updatedBy: 'sistema',
  article: {
    title: 'The Beezy Box (TBB) — Desenvolvimento de uma Tecnologia Bioacústica Experimental',
    subtitle: 'SESI Hortobots FLL (SESI 437) · Bioacústica Vegetal, Abelhas Jataí e Visão Computacional',
    summary:
      'Como podemos preservar e restaurar espécies de abelhas para a manutenção da biodiversidade? O The Beezy Box (TBB) é um dispositivo experimental criado pela equipe SESI Hortobots (Escola SESI de Hortolândia) para a temporada FIRST LEGO League Challenge BIOGLOW 2026/2027. Combinando estímulo acústico de 250 Hz em ESP32-S3 e câmera com inteligência artificial (JatAI / YOLOv8n), o projeto monitora e investiga a resposta de abelhas jataí (Tetragonisca angustula). No ensaio piloto de campo (22/11/2026), a taxa foi de 11,56 abelhas/min com buzzer ligado contra 6,48/min desligado (+78,4%); na simulação semanal (22 a 28/11), projetou-se +87,13% de registros.',
    sections: [
      {
        id: 'sec-introducao',
        title: '1. Resumo e Introdução: A Pergunta e a Ideia',
        category: 'projeto',
        status: 'completo',
        body:
          'Pergunta norteadora: Como podemos preservar e restaurar espécies de abelhas para a manutenção da biodiversidade?\n\nAs abelhas são os polinizadores mais importantes das lavouras brasileiras: participam da polinização de 91 das 114 culturas que dependem de polinizadores e são as únicas responsáveis por 74 delas, com serviço estimado em cerca de R$ 43 bilhões em 2018 (Wolowski et al., 2019). No mundo, cerca de 90% das espécies silvestres de plantas com flores dependem de animais para se reproduzir (IPBES, 2016; FAO). Ao mesmo tempo, sofrem com desmatamento, uso abusivo de agrotóxicos (mais de 500 milhões de abelhas mortas no Brasil nos últimos cinco anos) e mudanças climáticas.\n\nPreservar espécies de abelhas exige reduzir essas ameaças; restaurá-las exige também garantir alimento. Estudos mostram que colônias de abelhas sem ferrão crescem mais rápido em ambientes com oferta contínua de recursos florais (Kaluza et al., 2018) e preferem néctares mais concentrados em açúcar (Biesmeijer; Ermers, 1999; I’Anson Price et al., 2021).\n\nBase Científica: Veits et al. (2019) demonstraram que flores de Oenothera drummondii expostas ao som do voo de abelhas (ou a sons sintéticos de frequência semelhante) vibram e produzem néctar mais doce em três minutos (19% a 20% de açúcar contra 16% no silêncio). O The Beezy Box (TBB) explora essa lacuna de forma aplicada em campo, sendo concebido como ferramenta complementar de manejo, conservação e monitoramento para agricultores de pequena e média escala, apicultores e meliponicultores.',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: [
          {
            id: 'att-equipe',
            name: 'Equipe SESI Hortobots FLL — Técnico, mentor e integrantes',
            kind: 'image',
            mime: 'image/jpeg',
            url: '/bioglow/season-project/equipe-hortobots.jpg',
            uploadedAt: DEFAULT_SEASON_PROJECT_NOW
          }
        ]
      },
      {
        id: 'sec-materiais',
        title: '2. Materiais e Métodos: O Dispositivo e a Arquitetura',
        category: 'metodologia',
        status: 'completo',
        body:
          '2.1 Hardware e Estrutura Física:\n• Caixa protótipo impressa em 3D com tampa deslizante e aberturas laterais para ventilação, emissão acústica e posicionamento da câmera.\n• Microcontrolador ESP32-S3 responsável por controlar o buzzer piezoelétrico (frequência alvo de 250 Hz), gerenciar a câmera e criar uma rede Wi-Fi local.\n• Alimentação portátil voltada para operação em campo.\n\n2.2 Inteligência Artificial JatAI (YOLOv8n):\n• A detecção e a contagem automática de abelhas jataí (Tetragonisca angustula) são realizadas em computador local conectado à rede Wi-Fi do ESP32-S3.\n• O modelo YOLOv8n (JatAI) foi treinado pela própria equipe com fotografias de abelhas jataí, registrando as detecções, quantidade por quadro, presença do tubo de entrada e nível de confiança em planilhas CSV (abelhas_buzzer_ligado.csv e abelhas_buzzer_desligado.csv).\n\n2.3 Ensaio Piloto e Simulação 3D:\n• Ensaio piloto realizado em 22/11/2026 (dia ensolarado, 26 °C, entre 13h50 e 14h29) em colmeia de jataí, comparando controle desligado (32,87 min) e buzzer ligado a 250 Hz (22,23 min).\n• A partir desses dados medidos, a equipe programou uma simulação 3D para projetar uma semana completa (22 a 28/11/2026, das 6h às 18h, em ciclos alternados de 15 min ligado e 15 min desligado).',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: [
          {
            id: 'att-prototipo',
            name: 'Protótipo físico The Beezy Box (TBB) impresso em 3D',
            kind: 'image',
            mime: 'image/jpeg',
            url: '/bioglow/season-project/prototipo-beezy-box.jpg',
            uploadedAt: DEFAULT_SEASON_PROJECT_NOW
          }
        ]
      },
      {
        id: 'sec-resultados',
        title: '3. Resultados e Discussão (Tabelas 1 e 2)',
        category: 'resultados',
        status: 'completo',
        body:
          'Tabela 1 — Ensaio Piloto de Campo (22/11/2026 — dados medidos pela equipe):\n• Janela registrada: Controle 13:56–14:29 (32,87 min) | Buzzer 250 Hz 13:50–14:12 (22,23 min)\n• Total de registros: 189 (controle) vs. 220 (ligado, +16,4%)\n• Total de abelhas contabilizadas: 213 (controle) vs. 257 (ligado, +20,7%)\n• Registros por minuto: 5,75/min (controle) vs. 9,90/min (ligado, +72,2%)\n• Abelhas por minuto: 6,48/min (controle) vs. 11,56/min (ligado, +78,4%)\n• Registros com mais de 1 abelha: 23 (12,2%) vs. 33 (15,0%, +2,8 p.p.) | Máximo por quadro: 3 vs. 4\n• Registros com tubo visível: 97 (51,3%) vs. 89 (40,5%, −10,8 p.p.)\n• Confiança média do modelo: 17,55% (controle) vs. 17,49% (ligado, −0,06 p.p.) — indicando estabilidade do detector.\n\nTabela 2 — Simulação Semanal (22 a 28/11/2026, janela 06:00–18:00, ciclos 15/15 min):\n• 22/11 (Dom · Sol, 26 °C): 2.564 ligado vs. 1.379 controle (razão 1,86 | +85,9%)\n• 23/11 (Seg · Sol, 28 °C): 2.791 ligado vs. 1.473 controle (razão 1,89 | +89,5%)\n• 24/11 (Ter · Sol, 28 °C): 3.161 ligado vs. 1.706 controle (razão 1,85 | +85,3%)\n• 25/11 (Qua · Sol, 26 °C): 2.904 ligado vs. 1.585 controle (razão 1,83 | +83,2%)\n• 26/11 (Qui · Nublado, 23 °C): 1.825 ligado vs. 937 controle (razão 1,95 | +94,8%)\n• 27/11 (Sex · Sol, 25 °C): 2.551 ligado vs. 1.352 controle (razão 1,89 | +88,7%)\n• 28/11 (Sáb · Sol, 27 °C): 3.087 ligado vs. 1.659 controle (razão 1,86 | +86,1%)\n• TOTAL: 18.883 ligado vs. 10.091 controle | MÉDIA DIÁRIA: 2.697,6 vs. 1.441,6 (razão 1,87 | +87,13%)\n\nDiscussão: Os resultados são preliminares e promissores — indicam aumento expressivo nas detecções durante o estímulo de 250 Hz, servindo como base sólida para novos ciclos experimentais com medição direta do açúcar no néctar.',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: [
          {
            id: 'att-grafico',
            name: 'Comparativo Diário de Visitação, Taxa/Min e Média — Simulação BioGlow (22/11 a 28/11)',
            kind: 'image',
            mime: 'image/webp',
            url: '/bioglow/season-project/grafico-comparativo-250hz.webp',
            uploadedAt: DEFAULT_SEASON_PROJECT_NOW
          }
        ]
      },
      {
        id: 'sec-conclusao',
        title: '4. Conclusão e Próximos Passos Científicos',
        category: 'resultados',
        status: 'completo',
        body:
          'O The Beezy Box não propõe uma solução única, e sim uma peça estratégica: investigar se um estímulo bioacústico de baixa frequência (250 Hz) favorece a atividade de polinizadores nativos, acompanhado por um sistema automatizado acessível de monitoramento.\n\nNo ensaio piloto, a taxa de abelhas jataí detectadas foi 78,4% maior com o buzzer ligado, e a simulação semanal projetou diferença de mesma ordem (+87,13%).\n\nPróximos passos planejados pela equipe:\n1. Repetir o ensaio por vários dias consecutivos, com ciclos alternados, ordem sorteada, múltiplas colmeias e aplicação de testes estatísticos.\n2. Medir o néctar e as visitas: comparar diretamente a concentração de açúcar (refratômetro / graus Brix) e a frequência de visitas florais com e sem som.\n3. Calibrar o estímulo acústico: medir a intensidade sonora em dB (o estudo de referência usou ~75 dB a 10 cm) e testar outras frequências, distâncias e espécies de plantas.\n4. Acompanhar a saúde, sobrevivência e reprodução das colônias ao longo do tempo e avaliar possíveis efeitos em outros organismos.',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: []
      },
      {
        id: 'sec-validacoes',
        title: '5. Validações com Especialistas e Equipe Hortobots',
        category: 'jatai',
        status: 'completo',
        body:
          'Validações presenciais com especialistas:\n• Tássia Oliveira Biazon (bióloga marinha — UNESP, reunião em 26/11/2026): indicou ferramentas para elaboração dos gráficos, forneceu o contato de um apicultor e auxiliou na definição de protocolos para testar o TBB.\n• Pedro Vinícius de Melo dos Santos (zoólogo — reunião em 23/11/2026): auxiliou na realização dos testes, sugerindo simular condições mais próximas da realidade. Após seu feedback, a equipe passou a considerar a região antes de recomendar uma espécie nativa.\n• Seminários escolares (15 e 17/09/2026): apresentação à comunidade escolar com coleta de opiniões por formulário.\n\nEquipe SESI Hortobots FLL (Escola SESI de Hortolândia — SESI 437):\n• Integrantes: Alice Haiter, Anna Clara Costa Alves, Lavínia da Costa Viana, Leandro de Oliveira Santos, Olavo Grolli de Souza Moraes, Paulo André de Oliveira Reis e Vitor Emanuel da Silva Nonato.\n• Mentor: Tiago Ferreira Gregório | Técnico: Everaldo de Jesus Leal Filho.',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: [
          {
            id: 'att-unesp',
            name: 'Tássia Oliveira Biazon — Bióloga Marinha (UNESP)',
            kind: 'image',
            mime: 'image/jpeg',
            url: '/bioglow/season-project/validacao-unesp.jpg',
            uploadedAt: DEFAULT_SEASON_PROJECT_NOW
          },
          {
            id: 'att-sesi',
            name: 'Pedro Vinícius de Melo dos Santos — Zoólogo (Validação Técnica)',
            kind: 'image',
            mime: 'image/jpeg',
            url: '/bioglow/season-project/validacao-especialista-sesi.jpg',
            uploadedAt: DEFAULT_SEASON_PROJECT_NOW
          }
        ]
      },
      {
        id: 'sec-conscientizacao',
        title: '6. Conscientização: O que fazer se encontrar abelhas em casa?',
        category: 'conscientizacao',
        status: 'completo',
        body:
          'As abelhas são essenciais para a polinização de plantas silvestres e culturas agrícolas, sustentando a biodiversidade e a produção de alimentos. A redução de habitats, uso inadequado de agrotóxicos e desinformação colocam diversas espécies em risco.\n\nSe houver um enxame ou colmeia em casa ou próximo à escola:\n• Não tente exterminar, queimar ou aplicar venenos e inseticidas — além de prejudicar o meio ambiente, muitas espécies nativas são protegidas por lei.\n• Mantenha distância segura e evite ruídos ou vibrações próximas ao ninho.\n• Para abelhas com ferrão (Apis mellifera) em área de risco, acione o Corpo de Bombeiros (193), a Defesa Civil ou um apicultor/resgatista credenciado da região.\n• Para abelhas sem ferrão (como a jataí), procure um meliponicultor autorizado para orientações de manejo ou transferência segura apenas quando houver risco real à colônia.',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: []
      },
      {
        id: 'sec-referencias',
        title: '7. Fontes e Referências Bibliográficas',
        category: 'jatai',
        status: 'completo',
        body:
          '• BASTOS, B. P.; LIMA, L. C. L.; DÓREA, M. C. Fontes de pólen usadas por Tetragonisca angustula na Floresta Atlântica. Sociobiology, v. 67, n. 4, p. 535–544, 2020.\n• BIESMEIJER, J. C.; ERMERS, M. C. W. Alimento social em abelhas sem ferrão. Behavioral Ecology and Sociobiology, v. 46, p. 129–140, 1999.\n• BJERGE, K.; MANN, H. M. R.; HØYE, T. T. Rastreamento e monitoramento de insetos em tempo real com visão computacional. Remote Sensing in Ecology and Conservation, v. 8, n. 3, p. 315–327, 2022.\n• ESPRESSIF SYSTEMS. ESP32-S3 Series Datasheet.\n• FAO. Ação Global sobre Serviços de Polinização para Agricultura Sustentável.\n• FRANCISCO, F. O. et al. Estruturação populacional de Tetragonisca angustula no sul do Brasil. Insect Science, v. 24, n. 5, p. 877–890, 2017.\n• IPBES (2016). Assessment Report on Pollinators, Pollination and Food Production.\n• KALUZA, B. F. et al. (2018). Crescimento de colônias de abelhas sem ferrão e oferta contínua de recursos florais.\n• VEITS, M. et al. (2019). Flowers respond to pollinator sound within minutes by increasing nectar sugar concentration. Ecology Letters.\n• WOLOWSKI, M. et al. (2019). Relatório Temático sobre Polinização, Polinizadores e Produção de Alimentos no Brasil (BPBES).',
        updatedAt: DEFAULT_SEASON_PROJECT_NOW,
        attachments: []
      }
    ]
  },
  tests: [
    {
      id: 'test-piloto-22-11',
      date: '2026-11-22',
      time: '13:50–14:29',
      title: 'Ensaio Piloto de Campo (Medido) — Jataí (22/11/2026)',
      description: 'Coleta real em colmeia de Tetragonisca angustula: Controle desligado (32,87 min) vs. Buzzer 250 Hz ligado (22,23 min).',
      weather: 'Ensolarado',
      temperatureC: 26,
      humidityPct: 62,
      windKmh: 8,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 257,
      beeAppearancesBuzzerOn: 257,
      beeAppearancesBuzzerOff: 213,
      notes: 'Taxa real: 11,56 abelhas/min com buzzer ligado vs. 6,48/min desligado (+78,4%). Confiança média JatAI/YOLOv8n: 17,49% vs. 17,55%.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-22-11',
      date: '2026-11-22',
      time: '06:00–18:00',
      title: 'Simulação Dia 1 — Dom (22/11)',
      description: 'Projeção semanal em ciclos alternados de 15/15 min (baseada no piloto).',
      weather: 'Ensolarado',
      temperatureC: 26,
      humidityPct: 62,
      windKmh: 8,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 2564,
      beeAppearancesBuzzerOn: 2564,
      beeAppearancesBuzzerOff: 1379,
      notes: 'Razão ligado/controle: 1,86 (+85,9%) · Taxa: 7,12/min vs. 3,83/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-23-11',
      date: '2026-11-23',
      time: '06:00–18:00',
      title: 'Simulação Dia 2 — Seg (23/11)',
      description: 'Projeção semanal em ciclos alternados de 15/15 min.',
      weather: 'Ensolarado',
      temperatureC: 28,
      humidityPct: 58,
      windKmh: 9,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 2791,
      beeAppearancesBuzzerOn: 2791,
      beeAppearancesBuzzerOff: 1473,
      notes: 'Razão ligado/controle: 1,89 (+89,5%) · Taxa: 7,75/min vs. 4,09/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-24-11',
      date: '2026-11-24',
      time: '06:00–18:00',
      title: 'Simulação Dia 3 — Ter (24/11)',
      description: 'Pico semanal projetado em dia ensolarado a 28 °C.',
      weather: 'Ensolarado',
      temperatureC: 28,
      humidityPct: 55,
      windKmh: 7,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 3161,
      beeAppearancesBuzzerOn: 3161,
      beeAppearancesBuzzerOff: 1706,
      notes: 'Razão ligado/controle: 1,85 (+85,3%) · Taxa: 8,78/min vs. 4,74/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-25-11',
      date: '2026-11-25',
      time: '06:00–18:00',
      title: 'Simulação Dia 4 — Qua (25/11)',
      description: 'Projeção semanal em ciclos alternados de 15/15 min.',
      weather: 'Ensolarado',
      temperatureC: 26,
      humidityPct: 60,
      windKmh: 10,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 2904,
      beeAppearancesBuzzerOn: 2904,
      beeAppearancesBuzzerOff: 1585,
      notes: 'Razão ligado/controle: 1,83 (+83,2%) · Taxa: 8,07/min vs. 4,40/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-26-11',
      date: '2026-11-26',
      time: '06:00–18:00',
      title: 'Simulação Dia 5 — Qui (26/11)',
      description: 'Dia nublado (23 °C) com queda geral de atividade, mantendo maior vantagem relativa do buzzer.',
      weather: 'Nublado',
      temperatureC: 23,
      humidityPct: 74,
      windKmh: 12,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 1825,
      beeAppearancesBuzzerOn: 1825,
      beeAppearancesBuzzerOff: 937,
      notes: 'Razão ligado/controle: 1,95 (+94,8%) · Taxa: 5,07/min vs. 2,60/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-27-11',
      date: '2026-11-27',
      time: '06:00–18:00',
      title: 'Simulação Dia 6 — Sex (27/11)',
      description: 'Projeção semanal em ciclos alternados de 15/15 min.',
      weather: 'Ensolarado',
      temperatureC: 25,
      humidityPct: 61,
      windKmh: 8,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 2551,
      beeAppearancesBuzzerOn: 2551,
      beeAppearancesBuzzerOff: 1352,
      notes: 'Razão ligado/controle: 1,89 (+88,7%) · Taxa: 7,09/min vs. 3,76/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    },
    {
      id: 'test-sim-28-11',
      date: '2026-11-28',
      time: '06:00–18:00',
      title: 'Simulação Dia 7 — Sáb (28/11)',
      description: 'Encerramento da semana: total de 18.883 registros ligado vs. 10.091 controle (+87,13%).',
      weather: 'Ensolarado',
      temperatureC: 27,
      humidityPct: 57,
      windKmh: 7,
      buzzerActive: true,
      frequencyHz: 250,
      beeAppearances: 3087,
      beeAppearancesBuzzerOn: 3087,
      beeAppearancesBuzzerOff: 1659,
      notes: 'Razão ligado/controle: 1,86 (+86,1%) · Taxa: 8,57/min vs. 4,61/min.',
      attachments: [],
      createdBy: 'sistema',
      createdAt: DEFAULT_SEASON_PROJECT_NOW,
      updatedAt: DEFAULT_SEASON_PROJECT_NOW
    }
  ]
};

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Falha ao ler arquivo selecionado.'));
    reader.readAsDataURL(file);
  });
}

function ClimateBeeChart({ tests }: { tests: SeasonProjectTest[] }) {
  const ordered = useMemo(
    () =>
      [...tests]
        .filter(
          t =>
            t.beeAppearancesBuzzerOn !== null ||
            t.beeAppearancesBuzzerOff !== null ||
            t.beeAppearances !== null ||
            t.temperatureC !== null ||
            t.humidityPct !== null
        )
        .sort((a, b) => String(a.date).localeCompare(String(b.date))),
    [tests]
  );

  const [showTemp, setShowTemp] = useState(true);
  const [showHumidity, setShowHumidity] = useState(true);

  if (ordered.length === 0) {
    return (
      <div className="sp-empty-chart">
        <BarChart3 size={32} />
        <strong>Sem registros para exibir no gráfico</strong>
        <p>
          Adicione um teste científico na aba abaixo para visualizar as curvas comparativas de visitação e clima.
        </p>
      </div>
    );
  }

  const width = 760;
  const height = 270;
  const padL = 48;
  const padR = 48;
  const padT = 24;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getOn = (t: SeasonProjectTest): number => {
    if (t.beeAppearancesBuzzerOn !== null && t.beeAppearancesBuzzerOn !== undefined)
      return t.beeAppearancesBuzzerOn;
    if (t.buzzerActive === true && t.beeAppearances !== null) return t.beeAppearances;
    return 0;
  };
  const getOff = (t: SeasonProjectTest): number => {
    if (t.beeAppearancesBuzzerOff !== null && t.beeAppearancesBuzzerOff !== undefined)
      return t.beeAppearancesBuzzerOff;
    if (t.buzzerActive === false && t.beeAppearances !== null) return t.beeAppearances;
    return 0;
  };

  const maxBees = Math.max(10, ...ordered.map(t => Math.max(getOn(t), getOff(t))));
  const maxClimate = Math.max(
    100,
    ...ordered.map(t => Math.max(Number(t.temperatureC ?? 0), Number(t.humidityPct ?? 0)))
  );

  const xAt = (i: number) => (ordered.length === 1 ? padL + plotW / 2 : padL + (i / (ordered.length - 1)) * plotW);
  const yBees = (val: number) => padT + plotH - (val / maxBees) * plotH;
  const yClim = (val: number) => padT + plotH - (val / maxClimate) * plotH;

  const buildPath = (getter: (t: SeasonProjectTest) => number | null, yFn: (v: number) => number) => {
    const pts = ordered
      .map((t, i) => {
        const v = getter(t);
        return v === null || Number.isNaN(v) ? null : `${xAt(i)},${yFn(v)}`;
      })
      .filter(Boolean) as string[];
    if (pts.length === 0) return '';
    return `M ${pts.join(' L ')}`;
  };

  const tempPath = showTemp ? buildPath(t => t.temperatureC, yClim) : '';
  const humPath = showHumidity ? buildPath(t => t.humidityPct, yClim) : '';

  return (
    <div className="sp-chart-box">
      <div className="sp-chart-controls">
        <span className="sp-chart-legend-item bees-on">
          <i /> Buzzer Ligado
        </span>
        <span className="sp-chart-legend-item bees-off">
          <i /> Buzzer Desligado
        </span>
        <button
          type="button"
          className={`sp-chart-toggle ${showTemp ? 'active temp' : ''}`}
          onClick={() => setShowTemp(v => !v)}
        >
          Temperatura (°C)
        </button>
        <button
          type="button"
          className={`sp-chart-toggle ${showHumidity ? 'active hum' : ''}`}
          onClick={() => setShowHumidity(v => !v)}
        >
          Umidade (%)
        </button>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="sp-chart-svg" role="img" aria-label="Gráfico de aparições de abelhas com buzzer ligado e desligado vs parâmetros climáticos">
        {[0, 0.25, 0.5, 0.75, 1].map((step, idx) => {
          const y = padT + plotH * (1 - step);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#173d2d22" strokeDasharray="4 4" />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#173d2d99">
                {Math.round(maxBees * step)}
              </text>
              <text x={width - padR + 8} y={y + 4} textAnchor="start" fontSize="11" fill="#173d2d99">
                {Math.round(maxClimate * step)}
              </text>
            </g>
          );
        })}

        {ordered.map((t, i) => {
          const x = xAt(i);
          const on = getOn(t);
          const off = getOff(t);
          const totalW = Math.min(44, Math.max(20, plotW / Math.max(ordered.length * 2.5, 4)));
          const half = totalW / 2;
          const gap = 2;
          const barOnY = yBees(on);
          const barOffY = yBees(off);
          return (
            <g key={t.id}>
              <rect
                x={x - half - gap / 2}
                y={barOnY}
                width={half}
                height={Math.max(2, padT + plotH - barOnY)}
                rx={3}
                fill="#173d2d"
                opacity={0.82}
              >
                <title>{`${t.title} — Buzzer Ligado: ${on} aparições`}</title>
              </rect>
              <rect
                x={x + gap / 2}
                y={barOffY}
                width={half}
                height={Math.max(2, padT + plotH - barOffY)}
                rx={3}
                fill="#d97706"
                opacity={0.82}
              >
                <title>{`${t.title} — Buzzer Desligado: ${off} aparições`}</title>
              </rect>
              <text x={x} y={height - 14} textAnchor="middle" fontSize="11" fill="#173d2d">
                {t.date ? `${t.date.slice(8)}/${t.date.slice(5, 7)}` : `T${i + 1}`}
              </text>
            </g>
          );
        })}

        {tempPath && <path d={tempPath} fill="none" stroke="#dc2626" strokeWidth={2.5} />}
        {humPath && <path d={humPath} fill="none" stroke="#0284c7" strokeWidth={2.5} />}

        {ordered.map((t, i) => (
          <g key={`${t.id}-pts`}>
            {showTemp && t.temperatureC !== null && (
              <circle cx={xAt(i)} cy={yClim(t.temperatureC)} r={4} fill="#dc2626">
                <title>{`Temp: ${t.temperatureC}°C`}</title>
              </circle>
            )}
            {showHumidity && t.humidityPct !== null && (
              <circle cx={xAt(i)} cy={yClim(t.humidityPct)} r={4} fill="#0284c7">
                <title>{`Umidade: ${t.humidityPct}%`}</title>
              </circle>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SeasonProjectView({ user }: { user: AccountUser | null }) {
  const canEdit = user?.role === 'fll';
  const [data, setData] = useState<SeasonProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'artigo' | 'testes'>('artigo');

  // Edição de artigo (Aluno FLL)
  const [editingHeader, setEditingHeader] = useState(false);
  const [headerDraft, setHeaderDraft] = useState({ title: '', subtitle: '', summary: '' });
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [sectionDraft, setSectionDraft] = useState<SeasonArticleSection | null>(null);
  const [addingSection, setAddingSection] = useState(false);
  const [newSection, setNewSection] = useState<{
    title: string;
    category: SeasonArticleSection['category'];
    status: 'completo' | 'em_aberto';
    body: string;
    openNote: string;
  }>({
    title: '',
    category: 'projeto',
    status: 'em_aberto',
    body: '',
    openNote: ''
  });

  // Criação / edição de teste científico
  const emptyTestForm = () => ({
    id: '',
    date: new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()),
    time: '',
    appearanceTimes: '',
    title: '',
    description: '',
    weather: 'Ensolarado',
    temperatureC: '',
    humidityPct: '',
    beeAppearancesBuzzerOn: '',
    beeAppearancesBuzzerOff: '',
    notes: '',
    attachments: [] as SeasonAttachment[]
  });
  const [testFormOpen, setTestFormOpen] = useState(false);
  const [testForm, setTestForm] = useState(emptyTestForm);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api('/api/projeto-temporada')
      .then((res: SeasonProjectData) => {
        const isOldSeed =
          !res?.article?.sections?.length ||
          !Array.isArray(res.tests) ||
          res.tests.length === 0 ||
          res.article.sections.some(
            s => s.status === 'em_aberto' || s.body?.includes('[Em aberto')
          );
        const resolved = !isOldSeed ? res : DEFAULT_SEASON_PROJECT;
        if (active) {
          setData(resolved);
          setHeaderDraft({
            title: resolved.article.title,
            subtitle: resolved.article.subtitle,
            summary: resolved.article.summary
          });
        }
      })
      .catch(() => {
        if (active) {
          setData(DEFAULT_SEASON_PROJECT);
          setHeaderDraft({
            title: DEFAULT_SEASON_PROJECT.article.title,
            subtitle: DEFAULT_SEASON_PROJECT.article.subtitle,
            summary: DEFAULT_SEASON_PROJECT.article.summary
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistProject = async (next: SeasonProjectData, successMessage: string) => {
    setSaving(true);
    setErrorMsg('');
    try {
      const saved = await api('/api/projeto-temporada', {
        method: 'PUT',
        body: JSON.stringify(next)
      });
      setData(saved);
      setStatusMsg(successMessage);
      window.setTimeout(() => setStatusMsg(''), 4000);
      return true;
    } catch (err: any) {
      setErrorMsg(err?.message || 'Erro ao salvar alterações.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const uploadFiles = async (files: FileList | null): Promise<SeasonAttachment[]> => {
    if (!files || files.length === 0) return [];
    setUploading(true);
    setErrorMsg('');
    const uploaded: SeasonAttachment[] = [];
    try {
      for (const file of Array.from(files)) {
        const base64 = await fileToDataUrl(file);
        const res = await api('/api/projeto-temporada/media', {
          method: 'POST',
          body: JSON.stringify({
            name: file.name,
            type: file.type || 'application/octet-stream',
            data: base64
          })
        });
        uploaded.push(res);
      }
      return uploaded;
    } catch (err: any) {
      setErrorMsg(err?.message || 'Falha ao enviar arquivo anexo.');
      return uploaded;
    } finally {
      setUploading(false);
    }
  };

  const handleSaveHeader = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    const next: SeasonProjectData = {
      ...data,
      article: {
        ...data.article,
        title: headerDraft.title.trim() || data.article.title,
        subtitle: headerDraft.subtitle.trim(),
        summary: headerDraft.summary.trim()
      }
    };
    const ok = await persistProject(next, 'Cabeçalho do artigo atualizado!');
    if (ok) setEditingHeader(false);
  };

  const handleSaveSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !sectionDraft) return;
    const next: SeasonProjectData = {
      ...data,
      article: {
        ...data.article,
        sections: data.article.sections.map(s =>
          s.id === sectionDraft.id
            ? { ...sectionDraft, updatedAt: new Date().toISOString() }
            : s
        )
      }
    };
    const ok = await persistProject(next, 'Seção do artigo salva!');
    if (ok) {
      setEditingSectionId(null);
      setSectionDraft(null);
    }
  };

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !newSection.title.trim()) return;
    const created: SeasonArticleSection = {
      id: `sec-${Date.now().toString(36)}`,
      title: newSection.title.trim(),
      category: newSection.category,
      status: newSection.status,
      body: newSection.body.trim(),
      openNote: newSection.openNote.trim() || undefined,
      updatedAt: new Date().toISOString(),
      attachments: []
    };
    const next: SeasonProjectData = {
      ...data,
      article: {
        ...data.article,
        sections: [...data.article.sections, created]
      }
    };
    const ok = await persistProject(next, 'Nova seção adicionada ao artigo!');
    if (ok) {
      setAddingSection(false);
      setNewSection({ title: '', category: 'projeto', status: 'em_aberto', body: '', openNote: '' });
    }
  };

  const handleDeleteSection = async (id: string) => {
    if (!data) return;
    const next: SeasonProjectData = {
      ...data,
      article: {
        ...data.article,
        sections: data.article.sections.filter(s => s.id !== id)
      }
    };
    await persistProject(next, 'Seção removida.');
  };

  const handleSaveTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !testForm.title.trim()) return;
    const now = new Date().toISOString();
    const toNum = (v: string) => (v.trim() === '' ? null : Number(v));
    const onCount = toNum(testForm.beeAppearancesBuzzerOn);
    const offCount = toNum(testForm.beeAppearancesBuzzerOff);
    const totalBees =
      onCount === null && offCount === null ? null : (onCount ?? 0) + (offCount ?? 0);

    const entry: SeasonProjectTest = {
      id: testForm.id || `test-${Date.now().toString(36)}`,
      date: testForm.date,
      time: testForm.time.trim(),
      appearanceTimes: testForm.appearanceTimes.trim(),
      title: testForm.title.trim(),
      description: testForm.description.trim(),
      weather: testForm.weather.trim() || 'Ensolarado',
      temperatureC: toNum(testForm.temperatureC),
      humidityPct: toNum(testForm.humidityPct),
      windKmh: null,
      buzzerActive: onCount !== null && onCount > 0 ? true : offCount !== null && offCount > 0 ? false : null,
      frequencyHz: null,
      beeAppearances: totalBees,
      beeAppearancesBuzzerOn: onCount,
      beeAppearancesBuzzerOff: offCount,
      notes: testForm.notes.trim(),
      attachments: testForm.attachments,
      createdBy: user?.username || 'fll',
      createdAt: testForm.id
        ? data.tests.find(t => t.id === testForm.id)?.createdAt || now
        : now,
      updatedAt: now
    };

    const exists = data.tests.some(t => t.id === entry.id);
    const nextTests = exists
      ? data.tests.map(t => (t.id === entry.id ? entry : t))
      : [entry, ...data.tests];

    const ok = await persistProject(
      { ...data, tests: nextTests },
      exists ? 'Teste científico atualizado!' : 'Teste científico registrado!'
    );
    if (ok) {
      setTestFormOpen(false);
      setTestForm(emptyTestForm());
    }
  };

  const handleDeleteTest = async (id: string) => {
    if (!data) return;
    await persistProject(
      { ...data, tests: data.tests.filter(t => t.id !== id) },
      'Teste removido.'
    );
  };

  const stats = useMemo(() => {
    const tests = data?.tests || [];
    const onVals = tests
      .map(t =>
        t.beeAppearancesBuzzerOn !== undefined && t.beeAppearancesBuzzerOn !== null
          ? t.beeAppearancesBuzzerOn
          : t.buzzerActive === true
            ? t.beeAppearances
            : null
      )
      .filter((v): v is number => v !== null);
    const offVals = tests
      .map(t =>
        t.beeAppearancesBuzzerOff !== undefined && t.beeAppearancesBuzzerOff !== null
          ? t.beeAppearancesBuzzerOff
          : t.buzzerActive === false
            ? t.beeAppearances
            : null
      )
      .filter((v): v is number => v !== null);
    const tempVals = tests.map(t => t.temperatureC).filter((v): v is number => v !== null);
    const humVals = tests.map(t => t.humidityPct).filter((v): v is number => v !== null);
    const avg = (arr: number[]) => (arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : '—');
    return {
      total: tests.length,
      avgOn: avg(onVals),
      avgOff: avg(offVals),
      avgTemp: avg(tempVals),
      avgHum: avg(humVals)
    };
  }, [data]);

  if (loading) {
    return (
      <div className="sp-shell">
        <div className="sp-loading">Carregando Projeto da Temporada BIOGLOW...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="sp-shell">
        <div className="sp-alert error">{errorMsg || 'Conteúdo indisponível.'}</div>
      </div>
    );
  }

  return (
    <div className="sp-shell">
      <div className="sp-hero">
        <div className="sp-hero-kicker">
          <Leaf size={15} />
          <span>SESI HORTOBOTS · FIRST LEGO LEAGUE BIOGLOW 2026/2027</span>
          <span className={`sp-mode-pill ${canEdit ? 'edit' : 'read'}`}>
            {canEdit ? 'Modo Edição (Aluno FLL)' : 'Modo Leitura'}
          </span>
        </div>

        {!editingHeader ? (
          <>
            <div className="sp-hero-title-row">
              <h1>{data.article.title}</h1>
              {canEdit && (
                <button
                  type="button"
                  className="sp-btn-outline"
                  onClick={() => {
                    setHeaderDraft({
                      title: data.article.title,
                      subtitle: data.article.subtitle,
                      summary: data.article.summary
                    });
                    setEditingHeader(true);
                  }}
                >
                  <Edit3 size={15} /> Editar resumo
                </button>
              )}
            </div>
            <p className="sp-hero-subtitle">{data.article.subtitle}</p>
            <p className="sp-hero-summary">{data.article.summary}</p>
          </>
        ) : (
          <form className="sp-card sp-form" onSubmit={handleSaveHeader}>
            <label>
              <span>Título do Artigo</span>
              <input
                value={headerDraft.title}
                onChange={e => setHeaderDraft(h => ({ ...h, title: e.target.value }))}
                required
              />
            </label>
            <label>
              <span>Subtítulo</span>
              <input
                value={headerDraft.subtitle}
                onChange={e => setHeaderDraft(h => ({ ...h, subtitle: e.target.value }))}
              />
            </label>
            <label>
              <span>Resumo Executivo</span>
              <textarea
                rows={4}
                value={headerDraft.summary}
                onChange={e => setHeaderDraft(h => ({ ...h, summary: e.target.value }))}
              />
            </label>
            <div className="sp-form-actions">
              <button type="button" className="sp-btn-outline" onClick={() => setEditingHeader(false)}>
                Cancelar
              </button>
              <button type="submit" className="sp-btn-primary" disabled={saving}>
                <Save size={15} /> {saving ? 'Salvando...' : 'Salvar cabeçalho'}
              </button>
            </div>
          </form>
        )}

        <nav className="sp-pill-nav" aria-label="Navegação do Projeto da Temporada">
          <button
            type="button"
            className={activeTab === 'artigo' ? 'active' : ''}
            onClick={() => setActiveTab('artigo')}
          >
            <BookOpen size={16} /> Artigo e Conscientização
          </button>
          <button
            type="button"
            className={activeTab === 'testes' ? 'active' : ''}
            onClick={() => setActiveTab('testes')}
          >
            <FlaskConical size={16} /> Testes Científicos e Clima ({data.tests.length})
          </button>
        </nav>
      </div>

      {statusMsg && (
        <div className="sp-alert success">
          <CheckCircle2 size={17} /> <span>{statusMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="sp-alert error">
          <AlertCircle size={17} /> <span>{errorMsg}</span>
        </div>
      )}

      {activeTab === 'artigo' && (
        <div className="sp-article-layout">
          <aside className="sp-toc sp-card">
            <h2>Índice do Artigo</h2>
            <ol>
              {data.article.sections.map(sec => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                  {sec.status === 'em_aberto' && <span className="sp-open-dot" title="Área em aberto" />}
                </li>
              ))}
            </ol>
            {canEdit && (
              <button
                type="button"
                className="sp-btn-primary sp-full-btn"
                onClick={() => setAddingSection(true)}
              >
                <Plus size={15} /> Nova Seção
              </button>
            )}
          </aside>

          <div className="sp-article-content">
            {addingSection && canEdit && (
              <form className="sp-card sp-form" onSubmit={handleAddSection}>
                <h3>Adicionar Nova Seção (Estilo Wikipédia)</h3>
                <div className="sp-form-grid">
                  <label>
                    <span>Título da Seção</span>
                    <input
                      value={newSection.title}
                      onChange={e => setNewSection(s => ({ ...s, title: e.target.value }))}
                      placeholder="Ex.: 5. Resultados das Iterações do Protótipo"
                      required
                    />
                  </label>
                  <label>
                    <span>Categoria</span>
                    <select
                      value={newSection.category}
                      onChange={e => setNewSection(s => ({ ...s, category: e.target.value as any }))}
                    >
                      <option value="projeto">O Projeto (The Beezy Box)</option>
                      <option value="conscientizacao">Conscientização sobre Abelhas</option>
                      <option value="jatai">Abelhas Jataí</option>
                      <option value="metodologia">Metodologia</option>
                      <option value="resultados">Resultados e Iterações</option>
                    </select>
                  </label>
                  <label>
                    <span>Status da Seção</span>
                    <select
                      value={newSection.status}
                      onChange={e => setNewSection(s => ({ ...s, status: e.target.value as any }))}
                    >
                      <option value="em_aberto">Em aberto (aguardando dados)</option>
                      <option value="completo">Conteúdo consolidado</option>
                    </select>
                  </label>
                </div>
                <label>
                  <span>Texto Científico / Conteúdo</span>
                  <textarea
                    rows={6}
                    value={newSection.body}
                    onChange={e => setNewSection(s => ({ ...s, body: e.target.value }))}
                    placeholder="Escreva o conteúdo detalhado desta seção..."
                  />
                </label>
                {newSection.status === 'em_aberto' && (
                  <label>
                    <span>Aviso de pendência (o que falta completar)</span>
                    <input
                      value={newSection.openNote}
                      onChange={e => setNewSection(s => ({ ...s, openNote: e.target.value }))}
                      placeholder="Ex.: Faltam fotos do antes/depois e links das fontes."
                    />
                  </label>
                )}
                <div className="sp-form-actions">
                  <button type="button" className="sp-btn-outline" onClick={() => setAddingSection(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="sp-btn-primary" disabled={saving}>
                    <Save size={15} /> {saving ? 'Salvando...' : 'Publicar seção'}
                  </button>
                </div>
              </form>
            )}

            {data.article.sections.map(sec => {
              const isEditingThis = editingSectionId === sec.id && sectionDraft;
              return (
                <article className="sp-card sp-section" id={sec.id} key={sec.id}>
                  {!isEditingThis ? (
                    <>
                      <header className="sp-section-head">
                        <div>
                          <h2>{sec.title}</h2>
                        </div>
                        {canEdit && (
                          <div className="sp-section-actions">
                            <button
                              type="button"
                              className="sp-btn-outline"
                              onClick={() => {
                                setEditingSectionId(sec.id);
                                setSectionDraft({ ...sec });
                              }}
                            >
                              <Edit3 size={14} /> Editar
                            </button>
                            <button
                              type="button"
                              className="sp-btn-danger"
                              onClick={() => handleDeleteSection(sec.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </header>

                      <div className="sp-section-body">
                        {sec.body.split('\n').map((para, idx) =>
                          para.trim() ? <p key={idx}>{para}</p> : <br key={idx} />
                        )}
                      </div>

                      {sec.attachments.length > 0 && (
                        <div className="sp-attachments-grid">
                          {sec.attachments.map(att => (
                            <div className="sp-attachment-item" key={att.id}>
                              {att.kind === 'image' && (
                                <img src={resolveMediaUrl(att.url)} alt={att.name} loading="lazy" />
                              )}
                              {att.kind === 'video' && (
                                <video src={resolveMediaUrl(att.url)} controls preload="metadata" />
                              )}
                              {att.kind === 'pdf' && (
                                <a
                                  href={resolveMediaUrl(att.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="sp-pdf-link"
                                >
                                  <FileText size={20} />
                                  <span>{att.name}</span>
                                </a>
                              )}
                              <small>{att.name}</small>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <form className="sp-form" onSubmit={handleSaveSection}>
                      <h3>Editando Seção</h3>
                      <div className="sp-form-grid">
                        <label>
                          <span>Título</span>
                          <input
                            value={sectionDraft.title}
                            onChange={e => setSectionDraft(s => (s ? { ...s, title: e.target.value } : s))}
                            required
                          />
                        </label>
                        <label>
                          <span>Status</span>
                          <select
                            value={sectionDraft.status}
                            onChange={e =>
                              setSectionDraft(s => (s ? { ...s, status: e.target.value as any } : s))
                            }
                          >
                            <option value="em_aberto">Em aberto (aguardando dados)</option>
                            <option value="completo">Conteúdo consolidado</option>
                          </select>
                        </label>
                      </div>
                      <label>
                        <span>Conteúdo</span>
                        <textarea
                          rows={8}
                          value={sectionDraft.body}
                          onChange={e => setSectionDraft(s => (s ? { ...s, body: e.target.value } : s))}
                        />
                      </label>
                      {sectionDraft.status === 'em_aberto' && (
                        <label>
                          <span>Nota de pendência</span>
                          <input
                            value={sectionDraft.openNote || ''}
                            onChange={e => setSectionDraft(s => (s ? { ...s, openNote: e.target.value } : s))}
                          />
                        </label>
                      )}
                      <div className="sp-upload-row">
                        <label className="sp-upload-btn">
                          <Upload size={15} />
                          <span>{uploading ? 'Enviando...' : 'Anexar Imagem, Vídeo ou PDF'}</span>
                          <input
                            type="file"
                            multiple
                            accept="image/*,video/*,application/pdf"
                            disabled={uploading}
                            onChange={async e => {
                              const added = await uploadFiles(e.target.files);
                              if (added.length) {
                                setSectionDraft(s =>
                                  s ? { ...s, attachments: [...s.attachments, ...added] } : s
                                );
                              }
                            }}
                          />
                        </label>
                      </div>
                      {sectionDraft.attachments.length > 0 && (
                        <div className="sp-chip-list">
                          {sectionDraft.attachments.map(att => (
                            <span className="sp-chip" key={att.id}>
                              {att.name}
                              <button
                                type="button"
                                onClick={() =>
                                  setSectionDraft(s =>
                                    s
                                      ? { ...s, attachments: s.attachments.filter(a => a.id !== att.id) }
                                      : s
                                  )
                                }
                              >
                                <X size={12} />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="sp-form-actions">
                        <button
                          type="button"
                          className="sp-btn-outline"
                          onClick={() => {
                            setEditingSectionId(null);
                            setSectionDraft(null);
                          }}
                        >
                          Cancelar
                        </button>
                        <button type="submit" className="sp-btn-primary" disabled={saving || uploading}>
                          <Save size={15} /> {saving ? 'Salvando...' : 'Salvar seção'}
                        </button>
                      </div>
                    </form>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'testes' && (
        <div className="sp-tests-layout">
          <div className="sp-kpi-grid">
            <div className="sp-kpi-card">
              <FlaskConical size={20} />
              <div>
                <small>Testes Registrados</small>
                <strong>{stats.total}</strong>
              </div>
            </div>
            <div className="sp-kpi-card">
              <Leaf size={20} style={{ color: '#173d2d' }} />
              <div>
                <small>Buzzer Ligado (méd.)</small>
                <strong>{stats.avgOn}</strong>
              </div>
            </div>
            <div className="sp-kpi-card">
              <Leaf size={20} style={{ color: '#d97706' }} />
              <div>
                <small>Buzzer Desligado (méd.)</small>
                <strong>{stats.avgOff}</strong>
              </div>
            </div>
            <div className="sp-kpi-card">
              <Thermometer size={20} />
              <div>
                <small>Temperatura Média</small>
                <strong>{stats.avgTemp === '—' ? '—' : `${stats.avgTemp} °C`}</strong>
              </div>
            </div>
            <div className="sp-kpi-card">
              <Droplets size={20} />
              <div>
                <small>Umidade Média</small>
                <strong>{stats.avgHum === '—' ? '—' : `${stats.avgHum} %`}</strong>
              </div>
            </div>
          </div>

          <section className="sp-card">
            <div className="sp-section-head">
              <div>
                <h2>Correlação: Aparições de Abelhas Jataí × Parâmetros Climáticos</h2>
                <p className="sp-muted">
                  Comparativo entre quantidade de visitações (Buzzer Ligado vs Desligado) e variáveis de clima, temperatura e umidade.
                </p>
              </div>
              {canEdit && (
                <button
                  type="button"
                  className="sp-btn-primary"
                  onClick={() => {
                    setTestForm(emptyTestForm());
                    setTestFormOpen(true);
                  }}
                >
                  <Plus size={15} /> Registrar Teste da Placa
                </button>
              )}
            </div>
            <ClimateBeeChart tests={data.tests} />
          </section>

          {testFormOpen && canEdit && (
            <form className="sp-card sp-form" onSubmit={handleSaveTest}>
              <div className="sp-section-head">
                <h3>{testForm.id ? 'Editar Sessão de Teste' : 'Nova Sessão de Teste Científico'}</h3>
                <button type="button" className="sp-btn-outline" onClick={() => setTestFormOpen(false)}>
                  <X size={15} />
                </button>
              </div>
              <div className="sp-form-grid">
                <label>
                  <span>Data do Teste</span>
                  <input
                    type="date"
                    value={testForm.date}
                    onChange={e => setTestForm(f => ({ ...f, date: e.target.value }))}
                    required
                  />
                </label>
                <label>
                  <span>Título / Identificação da Sessão</span>
                  <input
                    value={testForm.title}
                    onChange={e => setTestForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="Ex.: Teste Campo #01 - Colmeia Jataí"
                    required
                  />
                </label>
                <label>
                  <span>Clima</span>
                  <select
                    value={testForm.weather}
                    onChange={e => setTestForm(f => ({ ...f, weather: e.target.value }))}
                  >
                    <option value="Ensolarado">Ensolarado</option>
                    <option value="Parcialmente nublado">Parcialmente nublado</option>
                    <option value="Nublado">Nublado</option>
                    <option value="Chuvoso">Chuvoso</option>
                    <option value="Ambiente controlado">Ambiente controlado</option>
                  </select>
                </label>
                <label>
                  <span>Temperatura (°C)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={testForm.temperatureC}
                    onChange={e => setTestForm(f => ({ ...f, temperatureC: e.target.value }))}
                    placeholder="Ex.: 26.5"
                  />
                </label>
                <label>
                  <span>Umidade (%)</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={testForm.humidityPct}
                    onChange={e => setTestForm(f => ({ ...f, humidityPct: e.target.value }))}
                    placeholder="Ex.: 62"
                  />
                </label>
                <label>
                  <span>Horário do Teste</span>
                  <input
                    type="time"
                    value={testForm.time}
                    onChange={e => setTestForm(f => ({ ...f, time: e.target.value }))}
                  />
                </label>
                <label>
                  <span>Aparições com Buzzer LIGADO</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={testForm.beeAppearancesBuzzerOn}
                    onChange={e => setTestForm(f => ({ ...f, beeAppearancesBuzzerOn: e.target.value }))}
                    placeholder="Nº de aparições com buzzer ativo"
                  />
                </label>
                <label>
                  <span>Aparições com Buzzer DESLIGADO</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={testForm.beeAppearancesBuzzerOff}
                    onChange={e => setTestForm(f => ({ ...f, beeAppearancesBuzzerOff: e.target.value }))}
                    placeholder="Nº de aparições sem buzzer (controle)"
                  />
                </label>
              </div>
              <label>
                <span>Horários de Aparição das Abelhas</span>
                <input
                  value={testForm.appearanceTimes}
                  onChange={e => setTestForm(f => ({ ...f, appearanceTimes: e.target.value }))}
                  placeholder="Ex.: 09:14, 09:27, 09:45"
                />
              </label>
              <label>
                <span>Descrição / Protocolo Aplicado</span>
                <textarea
                  rows={3}
                  value={testForm.description}
                  onChange={e => setTestForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Descreva o cenário, distância da flor/colmeia e duração do teste..."
                />
              </label>
              <label>
                <span>Observações e Conclusões</span>
                <textarea
                  rows={3}
                  value={testForm.notes}
                  onChange={e => setTestForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="Anotações sobre o comportamento das abelhas ou ajustes na placa..."
                />
              </label>
              <div className="sp-upload-row">
                <label className="sp-upload-btn">
                  <Upload size={15} />
                  <span>{uploading ? 'Enviando anexos...' : 'Anexar Planilha/Relatório em PDF, Fotos ou Vídeos'}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,application/pdf"
                    disabled={uploading}
                    onChange={async e => {
                      const added = await uploadFiles(e.target.files);
                      if (added.length) {
                        setTestForm(f => ({ ...f, attachments: [...f.attachments, ...added] }));
                      }
                    }}
                  />
                </label>
              </div>
              {testForm.attachments.length > 0 && (
                <div className="sp-chip-list">
                  {testForm.attachments.map(att => (
                    <span className="sp-chip" key={att.id}>
                      {att.name}
                      <button
                        type="button"
                        onClick={() =>
                          setTestForm(f => ({
                            ...f,
                            attachments: f.attachments.filter(a => a.id !== att.id)
                          }))
                        }
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div className="sp-form-actions">
                <button type="button" className="sp-btn-outline" onClick={() => setTestFormOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="sp-btn-primary" disabled={saving || uploading}>
                  <Save size={15} /> {saving ? 'Salvando...' : 'Salvar Teste Científico'}
                </button>
              </div>
            </form>
          )}

          <section className="sp-card">
            <h2>Planilha e Histórico de Testes da Placa</h2>
            {data.tests.length === 0 ? (
              <div className="sp-open-box">
                Nenhum teste cadastrado ainda. Utilize o botão de novo teste no perfil <strong>Aluno FLL</strong> para
                adicionar coletas de campo.
              </div>
            ) : (
              <div className="sp-test-list">
                {data.tests.map(t => (
                  <article className="sp-test-item" key={t.id}>
                    <header className="sp-test-head">
                      <div>
                        <span className="sp-test-date">
                          <Calendar size={13} /> {t.date}
                        </span>
                        <h3>{t.title}</h3>
                      </div>
                      {canEdit && (
                        <div className="sp-section-actions">
                          <button
                            type="button"
                            className="sp-btn-outline"
                            onClick={() => {
                              setTestForm({
                                id: t.id,
                                date: t.date,
                                time: t.time || '',
                                appearanceTimes: t.appearanceTimes || '',
                                title: t.title,
                                description: t.description,
                                weather: t.weather,
                                temperatureC: t.temperatureC === null ? '' : String(t.temperatureC),
                                humidityPct: t.humidityPct === null ? '' : String(t.humidityPct),
                                beeAppearancesBuzzerOn:
                                  t.beeAppearancesBuzzerOn === null || t.beeAppearancesBuzzerOn === undefined
                                    ? ''
                                    : String(t.beeAppearancesBuzzerOn),
                                beeAppearancesBuzzerOff:
                                  t.beeAppearancesBuzzerOff === null || t.beeAppearancesBuzzerOff === undefined
                                    ? ''
                                    : String(t.beeAppearancesBuzzerOff),
                                notes: t.notes,
                                attachments: t.attachments || []
                              });
                              setTestFormOpen(true);
                            }}
                          >
                            <Edit3 size={14} /> Editar
                          </button>
                          <button
                            type="button"
                            className="sp-btn-danger"
                            onClick={() => handleDeleteTest(t.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </header>

                    <div className="sp-param-badges">
                      {t.time && <span>🕐 Horário: {t.time}</span>}
                      <span><Sun size={13} /> Clima: {t.weather}</span>
                      <span><Thermometer size={13} /> Temp: {t.temperatureC !== null ? `${t.temperatureC} °C` : '—'}</span>
                      <span><Droplets size={13} /> Umidade: {t.humidityPct !== null ? `${t.humidityPct} %` : '—'}</span>
                      <span className="highlight">
                        🐝 Buzzer Ligado: {t.beeAppearancesBuzzerOn !== null && t.beeAppearancesBuzzerOn !== undefined ? t.beeAppearancesBuzzerOn : '—'} aparições
                      </span>
                      <span className="highlight">
                        🔇 Buzzer Desligado: {t.beeAppearancesBuzzerOff !== null && t.beeAppearancesBuzzerOff !== undefined ? t.beeAppearancesBuzzerOff : '—'} aparições
                      </span>
                      {t.appearanceTimes && <span>⏱ Horários: {t.appearanceTimes}</span>}
                    </div>

                    {t.description && <p>{t.description}</p>}
                    {t.notes && (
                      <p className="sp-muted">
                        <strong>Observações:</strong> {t.notes}
                      </p>
                    )}

                    {t.attachments && t.attachments.length > 0 && (
                      <div className="sp-attachments-grid">
                        {t.attachments.map(att => (
                          <div className="sp-attachment-item" key={att.id}>
                            {att.kind === 'image' && (
                              <a href={resolveMediaUrl(att.url)} target="_blank" rel="noopener noreferrer">
                                <ImageIcon size={14} /> {att.name}
                              </a>
                            )}
                            {att.kind === 'video' && (
                              <a href={resolveMediaUrl(att.url)} target="_blank" rel="noopener noreferrer">
                                <Video size={14} /> {att.name}
                              </a>
                            )}
                            {att.kind === 'pdf' && (
                              <a
                                href={resolveMediaUrl(att.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sp-pdf-link"
                              >
                                <FileText size={16} /> <span>{att.name}</span>
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
