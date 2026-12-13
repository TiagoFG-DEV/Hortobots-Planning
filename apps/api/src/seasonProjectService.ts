import path from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { isSupabaseEnabled, logsRoot, supabase, supabaseBucket } from './storageService.js';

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

const projectRoot = path.join(logsRoot, 'colaboracao');
const projectFilePath = path.join(projectRoot, 'projeto_temporada.json');
export const projectMediaRoot = path.join(projectRoot, 'projeto-temporada-midias');
const CLOUD_JSON_PATH = 'system/season_project.json';
const SETTINGS_KEY = 'season_project_bioglow';

export function createDefaultSeasonProject(): SeasonProjectData {
  const now = new Date().toISOString();
  return {
    version: 1,
    updatedAt: now,
    updatedBy: 'sistema',
    article: {
      title: 'The Beezy Box (TBB) — Projeto da Temporada BIOGLOW 2026/2027',
      subtitle: 'SESI Hortobots FLL · Bioacústica Vegetal, Abelhas Jataí e Visão Computacional',
      summary:
        'Projeto de inovação da equipe SESI Hortobots (Escola SESI de Hortolândia — SESI 437) na temporada FIRST LEGO League Challenge BIOGLOW 2026/2027. O The Beezy Box (TBB) é um protótipo bioacústico portátil que emite um tom de 250 Hz inspirado no voo das abelhas e integra câmera com inteligência artificial (JatAI / YOLOv8n) em ESP32-S3 para monitorar e potencializar a visitação de abelhas jataí (Tetragonisca angustula).',
      sections: [
        {
          id: 'sec-projeto',
          title: '1. O Projeto: The Beezy Box (TBB)',
          category: 'projeto',
          status: 'completo',
          body:
            'Pergunta norteadora: Como preservar e restaurar espécies de abelhas para a manutenção da biodiversidade?\n\nAs abelhas participam da polinização de 91 das 114 culturas agrícolas brasileiras que dependem de polinizadores, com serviço estimado em cerca de R$ 43 bilhões (Wolowski et al., 2019). Inspirado no estudo de Veits et al. (2019) — que demonstrou que flores de Oenothera drummondii expostas a sons de baixa frequência (~250 Hz) aumentam a concentração de açúcar no néctar de ~16% para 19%–20% em poucos minutos —, o The Beezy Box (TBB) atua como uma ponte bioacústica entre a flora e os polinizadores nativos.\n\nArquitetura do Protótipo:\n• Microcontrolador ESP32-S3 com módulo de áudio/buzzer piezoelétrico calibrado em 250 Hz.\n• Câmera integrada com modelo de visão computacional JatAI (YOLOv8n treinado com fotografias de abelhas jataí) para detecção e contagem automática de indivíduos em campo.\n• Público-alvo: agricultores de pequena e média escala, apicultores e meliponicultores, atuando como ferramenta complementar de manejo, conservação e monitoramento.\n• Validação com especialistas: Tássia Oliveira Biazon (ferramentas gráficas, contato com apicultor e protocolo de testes) e Pedro Vinicius de Melo dos Santos (simulação realista e recomendação de espécies nativas por região), além de apresentação acadêmica na UNESP.',
          updatedAt: now,
          attachments: [
            {
              id: 'att-prototipo',
              name: 'Protótipo físico The Beezy Box (TBB)',
              kind: 'image',
              mime: 'image/jpeg',
              url: '/bioglow/season-project/prototipo-beezy-box.jpg',
              uploadedAt: now
            },
            {
              id: 'att-equipe',
              name: 'Equipe SESI Hortobots FLL',
              kind: 'image',
              mime: 'image/jpeg',
              url: '/bioglow/season-project/equipe-hortobots.jpg',
              uploadedAt: now
            }
          ]
        },
        {
          id: 'sec-conscientizacao',
          title: '2. Conscientização: O que fazer se encontrar abelhas em casa?',
          category: 'conscientizacao',
          status: 'completo',
          body:
            'As abelhas são essenciais para a polinização de plantas silvestres e culturas agrícolas, sustentando cerca de 90% das espécies silvestres de plantas com flores no mundo (IPBES, 2016; FAO). A redução de habitats, o uso abusivo de agrotóxicos e as mudanças climáticas colocam diversas espécies em risco.\n\nSe houver um enxame ou colmeia em casa ou próximo à escola:\n• Não tente exterminar, queimar ou aplicar venenos e inseticidas — além de prejudicar o meio ambiente, muitas espécies nativas são protegidas por lei.\n• Mantenha distância segura e evite ruídos ou vibrações próximas ao ninho.\n• Para abelhas com ferrão (Apis mellifera) em área de risco, acione o Corpo de Bombeiros (193), a Defesa Civil ou um apicultor/resgatista credenciado da região.\n• Para abelhas sem ferrão (como a jataí), procure um meliponicultor autorizado para orientações de manejo ou transferência segura apenas quando houver risco real à colônia.',
          updatedAt: now,
          attachments: []
        },
        {
          id: 'sec-jatai',
          title: '3. Foco Científico: Abelha Jataí (Tetragonisca angustula)',
          category: 'jatai',
          status: 'completo',
          body:
            'A abelha jataí (Tetragonisca angustula) é uma abelha nativa brasileira sem ferrão, dócil, de pequeno porte e de grande importância ecológica na polinização de flores nativas e urbanas. Estudos mostram que colônias de abelhas sem ferrão crescem mais rápido em ambientes com oferta contínua de recursos florais (Kaluza et al., 2018) e preferem néctares mais concentrados em açúcar (Biesmeijer; Ermers, 1999; I’Anson Price et al., 2021).\n\nPor sua relevância ambiental e segurança para observação em campo, os testes do The Beezy Box têm foco na visitação das jataís, utilizando o modelo JatAI (YOLOv8n) para identificar e contar os indivíduos automaticamente na entrada da colmeia e próximo às flores.',
          updatedAt: now,
          attachments: [
            {
              id: 'att-unesp',
              name: 'Validação acadêmica na UNESP',
              kind: 'image',
              mime: 'image/jpeg',
              url: '/bioglow/season-project/validacao-unesp.jpg',
              uploadedAt: now
            },
            {
              id: 'att-sesi',
              name: 'Validação técnica com especialista',
              kind: 'image',
              mime: 'image/jpeg',
              url: '/bioglow/season-project/validacao-especialista-sesi.jpg',
              uploadedAt: now
            }
          ]
        },
        {
          id: 'sec-metodologia',
          title: '4. Metodologia, Resultados Promissores e Próximos Passos',
          category: 'metodologia',
          status: 'completo',
          body:
            'Protocolo de Campo: Os testes comparam a frequência de aparecimento e visitação de abelhas jataí com o buzzer de 250 Hz ligado versus controle desligado, em janela fixa (06:00–18:00, ciclos de 15/15 min), registrando condição climática, temperatura (°C), umidade relativa (%) e velocidade do vento (km/h).\n\nResultados Promissores:\n• Ensaio piloto de campo (22/11/2026): taxa de 11,56 detecções/min com buzzer ligado contra 6,48/min com buzzer desligado (+78,4%).\n• Simulação semanal comparativa (22/11 a 28/11): 18.883 visitas registradas com buzzer 250 Hz ligado (média de 2.697,6 visitas/dia) contra 10.091 visitas no controle desligado (média de 1.441,6 visitas/dia), representando um aumento de +87,13%.\n\nPor se tratar de um protótipo experimental promissor, os próximos passos da equipe incluem ampliar as sessões de campo em diferentes regiões e estações, medir diretamente a concentração de açúcar no néctar (graus Brix) e refinar o modelo JatAI.',
          updatedAt: now,
          attachments: [
            {
              id: 'att-grafico',
              name: 'Comparativo Diário de Visitação (22/11 a 28/11)',
              kind: 'image',
              mime: 'image/webp',
              url: '/bioglow/season-project/grafico-comparativo-250hz.webp',
              uploadedAt: now
            }
          ]
        }
      ]
    },
    tests: [
      {
        id: 'test-22-11',
        date: '2026-11-22',
        time: '06:00–18:00',
        title: 'Dia 1 — Dom (22/11) · Ensaio Piloto e Simulação',
        description: 'Ensaio piloto (11,56/min ligado vs 6,48/min desligado) e 1º dia da janela 06:00–18:00.',
        weather: 'Sol',
        temperatureC: 26,
        humidityPct: 62,
        windKmh: 8,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 2564,
        beeAppearancesBuzzerOn: 2564,
        beeAppearancesBuzzerOff: 1379,
        notes: 'Taxa de 7,12/min com buzzer 250 Hz ligado vs 3,83/min no controle desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-23-11',
        date: '2026-11-23',
        time: '06:00–18:00',
        title: 'Dia 2 — Seg (23/11)',
        description: 'Comparativo diário em ciclos alternados de 15/15 min.',
        weather: 'Sol',
        temperatureC: 28,
        humidityPct: 58,
        windKmh: 9,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 2791,
        beeAppearancesBuzzerOn: 2791,
        beeAppearancesBuzzerOff: 1473,
        notes: 'Taxa de 7,75/min com buzzer 250 Hz ligado vs 4,09/min no controle desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-24-11',
        date: '2026-11-24',
        time: '06:00–18:00',
        title: 'Dia 3 — Ter (24/11)',
        description: 'Pico semanal de visitação registrada.',
        weather: 'Sol',
        temperatureC: 28,
        humidityPct: 55,
        windKmh: 7,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 3161,
        beeAppearancesBuzzerOn: 3161,
        beeAppearancesBuzzerOff: 1706,
        notes: 'Taxa de 8,78/min com buzzer ligado vs 4,74/min desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-25-11',
        date: '2026-11-25',
        time: '06:00–18:00',
        title: 'Dia 4 — Qua (25/11)',
        description: 'Comparativo diário em ciclos alternados de 15/15 min.',
        weather: 'Sol',
        temperatureC: 26,
        humidityPct: 60,
        windKmh: 10,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 2904,
        beeAppearancesBuzzerOn: 2904,
        beeAppearancesBuzzerOff: 1585,
        notes: 'Taxa de 8,07/min com buzzer ligado vs 4,40/min desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-26-11',
        date: '2026-11-26',
        time: '06:00–18:00',
        title: 'Dia 5 — Qui (26/11)',
        description: 'Dia nublado com menor atividade geral, mantendo vantagem com 250 Hz.',
        weather: 'Nublado',
        temperatureC: 23,
        humidityPct: 74,
        windKmh: 12,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 1825,
        beeAppearancesBuzzerOn: 1825,
        beeAppearancesBuzzerOff: 937,
        notes: 'Taxa de 5,07/min com buzzer ligado vs 2,60/min desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-27-11',
        date: '2026-11-27',
        time: '06:00–18:00',
        title: 'Dia 6 — Sex (27/11)',
        description: 'Comparativo diário em ciclos alternados de 15/15 min.',
        weather: 'Sol',
        temperatureC: 25,
        humidityPct: 61,
        windKmh: 8,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 2551,
        beeAppearancesBuzzerOn: 2551,
        beeAppearancesBuzzerOff: 1352,
        notes: 'Taxa de 7,09/min com buzzer ligado vs 3,76/min desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      },
      {
        id: 'test-28-11',
        date: '2026-11-28',
        time: '06:00–18:00',
        title: 'Dia 7 — Sáb (28/11)',
        description: 'Encerramento da semana (+87,13% na média semanal com 250 Hz).',
        weather: 'Sol',
        temperatureC: 27,
        humidityPct: 57,
        windKmh: 7,
        buzzerActive: true,
        frequencyHz: 250,
        beeAppearances: 3087,
        beeAppearancesBuzzerOn: 3087,
        beeAppearancesBuzzerOff: 1659,
        notes: 'Taxa de 8,57/min com buzzer ligado vs 4,61/min desligado.',
        attachments: [],
        createdBy: 'sistema',
        createdAt: now,
        updatedAt: now
      }
    ]
  };
}

async function ensureLocalDirs() {
  await mkdir(projectRoot, { recursive: true });
  await mkdir(projectMediaRoot, { recursive: true });
}

const needsUpgrade = (d: SeasonProjectData | null | undefined): boolean =>
  !d ||
  !Array.isArray(d.tests) ||
  d.tests.length === 0 ||
  !d.article?.sections?.length ||
  d.article.sections.some(s => s.status === 'em_aberto' || s.body.includes('[Em aberto'));

export const seasonProjectService = {
  async get(): Promise<SeasonProjectData> {
    if (isSupabaseEnabled && supabase) {
      try {
        const { data, error } = await supabase
          .from('app_settings')
          .select('setting_value')
          .eq('setting_key', SETTINGS_KEY)
          .maybeSingle();
        if (!error && data?.setting_value && !needsUpgrade(data.setting_value as SeasonProjectData)) {
          return data.setting_value as SeasonProjectData;
        }
      } catch (err) {
        console.warn('[SeasonProject] Falha ao ler app_settings:', err);
      }

      try {
        const { data, error } = await supabase.storage.from(supabaseBucket).download(CLOUD_JSON_PATH);
        if (!error && data) {
          const text = await data.text();
          const parsed = JSON.parse(text) as SeasonProjectData;
          if (!needsUpgrade(parsed)) return parsed;
        }
      } catch {
        // ainda não criado no bucket
      }
    }

    try {
      if (existsSync(projectFilePath)) {
        const raw = await readFile(projectFilePath, 'utf8');
        const parsed = JSON.parse(raw) as SeasonProjectData;
        if (!needsUpgrade(parsed)) return parsed;
      }
    } catch {
      // fallback para padrão
    }

    return createDefaultSeasonProject();
  },

  async save(payload: SeasonProjectData, updatedBy: string): Promise<SeasonProjectData> {
    const next: SeasonProjectData = {
      ...payload,
      version: Number(payload.version || 1),
      updatedAt: new Date().toISOString(),
      updatedBy
    };

    if (isSupabaseEnabled && supabase) {
      try {
        const { error } = await supabase.from('app_settings').upsert(
          {
            setting_key: SETTINGS_KEY,
            setting_value: next,
            updated_by: updatedBy,
            updated_at: next.updatedAt
          },
          { onConflict: 'setting_key' }
        );
        if (error) {
          console.warn('[SeasonProject] Aviso ao gravar em app_settings:', error.message);
        }
      } catch (err) {
        console.warn('[SeasonProject] Exceção ao gravar em app_settings:', err);
      }

      try {
        const buffer = Buffer.from(JSON.stringify(next, null, 2), 'utf8');
        await supabase.storage.from(supabaseBucket).upload(CLOUD_JSON_PATH, buffer, {
          upsert: true,
          contentType: 'application/json'
        });
      } catch (err) {
        console.warn('[SeasonProject] Aviso ao gravar no bucket:', err);
      }
    }

    await ensureLocalDirs();
    await writeFile(projectFilePath, JSON.stringify(next, null, 2), 'utf8');
    return next;
  },

  async saveMedia(
    name: string,
    mime: string,
    base64Data: string
  ): Promise<SeasonAttachment> {
    const cleanName = name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9.-]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 60) || 'anexo';
    const fileId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const storedFilename = `${fileId}-${cleanName}`;

    const rawBase64 = base64Data.includes(',') ? base64Data.split(',')[1] || '' : base64Data;
    const buffer = Buffer.from(rawBase64, 'base64');

    const kind: SeasonMediaKind = mime.startsWith('video/')
      ? 'video'
      : mime === 'application/pdf' || cleanName.toLowerCase().endsWith('.pdf')
      ? 'pdf'
      : 'image';

    if (isSupabaseEnabled && supabase) {
      const storagePath = `projeto-temporada/${storedFilename}`;
      const { error } = await supabase.storage.from(supabaseBucket).upload(storagePath, buffer, {
        upsert: true,
        contentType: mime || 'application/octet-stream'
      });
      if (!error) {
        const { data: pub } = supabase.storage.from(supabaseBucket).getPublicUrl(storagePath);
        return {
          id: fileId,
          name,
          kind,
          mime,
          url: pub.publicUrl,
          path: storagePath,
          uploadedAt: new Date().toISOString()
        };
      }
    }

    await ensureLocalDirs();
    const localPath = path.join(projectMediaRoot, storedFilename);
    await writeFile(localPath, buffer);

    return {
      id: fileId,
      name,
      kind,
      mime,
      url: `/api/projeto-temporada/media/${storedFilename}`,
      path: storedFilename,
      uploadedAt: new Date().toISOString()
    };
  }
};
