import { faculties } from '../data/faculties';
import { THEME } from '../constants/theme';
import { buildSystemPrompt } from './chatKnowledge';

const FACULTY_KEYWORDS = [
  { keys: ['computer', 'it', 'ict', 'software', 'programming', 'kombiyuutar', 'teknooloji'], id: 'cit' },
  { keys: ['engineer', 'civil', 'electrical', 'biomedical', 'injineer'], id: 'eng' },
  { keys: ['medicine', 'medical', 'doctor', 'nursing', 'health', 'caafimaad', 'dhakhtar'], id: 'mhs' },
  { keys: ['business', 'economics', 'accounting', 'finance', 'mba', 'ganacsi', 'maaliyad'], id: 'ecom' },
  { keys: ['agriculture', 'veterinary', 'farm', 'beeraha', 'xoolaha'], id: 'vas' },
  { keys: ['education', 'teacher', 'teaching', 'waxbarasho', 'macallin'], id: 'edu' },
];

function findFacultyByMessage(text) {
  const lower = text.toLowerCase();
  for (const { keys, id } of FACULTY_KEYWORDS) {
    if (keys.some((k) => lower.includes(k))) {
      return faculties.find((f) => f.id === id);
    }
  }
  for (const f of faculties) {
    if (lower.includes(f.short.toLowerCase()) || lower.includes(f.name.toLowerCase())) {
      return f;
    }
  }
  return null;
}

function formatFacultyReply(f, lang) {
  if (lang === 'so') {
    return `**${f.icon} ${f.name}** (${f.duration})\n\n${f.desc}\n\n**Barnaamijyada:**\n${f.programs.map((p) => `• ${p}`).join('\n')}\n\n**Xirfadaha:**\n${f.careers.slice(0, 5).map((c) => `• ${c}`).join('\n')}\n\n🔗 [Booqo websaydhka](${f.link})\n\n💡 Qaado **Imtixaanka** ama isticmaal **Sahami** si aad u hesho ciyaar sax ah.`;
  }
  return `**${f.icon} ${f.name}** (${f.duration})\n\n${f.desc}\n\n**Programs:**\n${f.programs.map((p) => `• ${p}`).join('\n')}\n\n**Career paths:**\n${f.careers.slice(0, 5).map((c) => `• ${c}`).join('\n')}\n\n🔗 [Visit faculty website](${f.link})\n\n💡 Take the **Quiz** or use **Discover** for a personalized match.`;
}

function localReply(userText, lang) {
  const t = userText.toLowerCase().trim();

  const en = lang !== 'so';

  if (/^(hi|hello|hey|salaam|asc|waan)\b/i.test(t) || t === 'hi') {
    return en
      ? `Hello! I'm the FuturePath assistant for **${THEME.universityShort}**. I can help you explore faculties, programs, and careers.\n\nTry asking:\n• "Tell me about Medicine"\n• "I like computers — what should I study?"\n• "How do I apply to JUST?"`
      : `Salaam! Waxaan ahay kaaliyaha FuturePath ee **${THEME.universityShort}**. Waan kaa caawin karaa kulliyadaha, barnaamijyada, iyo xirfadaha.\n\nIsku day inaad weydiiso:\n• "Ii sheeg caafimaadka"\n• "Waxaan jeclahay kombiyuutarka"\n• "Sidee ayaan ugu codsan karaa JUST?"`;
  }

  if (/quiz|imtixaan|test|questionnaire/.test(t)) {
    return en
      ? `The **FuturePath Quiz** has two parts:\n1. **Faculty match** — 5 questions about your interests\n2. **Program match** — questions within your top faculty\n\nGo to **Take Quiz** in the menu or visit \`/quiz\`. Your progress saves automatically.`
      : `**Imtixaanka FuturePath** wuxuu leeyahay laba qaybood:\n1. **Ciyaarta kulliyadda** — 5 su'aalood oo ku saabsan xiisahaaga\n2. **Ciyaarta barnaamijka** — su'aalo gudaha kulliyaddaada ugu sareysa\n\nTag **Qaado Imtixaanka** ama \`/quiz\`. Horumarkaaga waa la keydiyaa.`;
  }

  if (/apply|admission|enroll|register|codso|gelitaan/.test(t)) {
    return en
      ? `To apply to **${THEME.universityName}**:\n\n• Admissions: ${THEME.admissionsLink}\n• Email: ${THEME.email}\n• Phone: ${THEME.phone}\n• Campus: ${THEME.address}\n\nUse our **Quiz** first to find your best faculty match, then apply with confidence.`
      : `Si aad ugu codsato **${THEME.universityName}**:\n\n• Gelitaanka: ${THEME.admissionsLink}\n• Email: ${THEME.email}\n• Telefoon: ${THEME.phone}\n• Goobta: ${THEME.address}\n\nMarka hore qaado **Imtixaanka** si aad u hesho kulliyadda ku habboon.`;
  }

  if (/how many|facult|kulliyad|6\b|list all/.test(t)) {
    const list = faculties.map((f) => `${f.icon} **${f.short}** — ${f.duration}`).join('\n');
    return en
      ? `**${THEME.universityShort} has 6 faculties:**\n\n${list}\n\nAsk about any faculty by name, or use **Browse** to search programs and careers.`
      : `**${THEME.universityShort} waxay leedahay 6 kulliyadood:**\n\n${list}\n\nWeydii magaca kulliyadda, ama isticmaal **Fiiri Kulliyadaha**.`;
  }

  if (/discover|slider|compare|isbarbardhig/.test(t)) {
    return en
      ? `**Discover** lets you adjust interest sliders (technology, math, science, business, social, arts) and see live faculty rankings — plus compare two faculties side by side.\n\nOpen **Discover** in the menu or go to \`/discover\`.`
      : `**Sahami** wuxuu kuu ogolaanayaa inaad hagaajiso jiidayaasha xiisaha oo aad aragto kala horreynta kulliyadaha — iyo isbarbardhig laba kulliyadood.\n\nFur **Sahami** ama \`/discover\`.`;
  }

  const faculty = findFacultyByMessage(userText);
  if (faculty) return formatFacultyReply(faculty, lang);

  if (/best|recommend|suggest|which faculty|help me choose|maxaa|kulliyaddee/.test(t)) {
    return en
      ? `I can't know your perfect match without your answers, but here's what works best:\n\n1. **Take the Quiz** (\`/quiz\`) — personalized faculty + program\n2. **Discover** (\`/discover\`) — explore with sliders\n3. Tell me your interests (e.g. "I love biology" or "I want to build apps") and I'll suggest a faculty.`
      : `Si aan u ogaado ciyaartaada saxda ah, isku day:\n\n1. **Imtixaanka** (\`/quiz\`) — kulliyad + barnaamij\n2. **Sahami** (\`/discover\`) — jiidayaasha\n3. Ii sheeg xiisahaaga (tusaale "waxaan jeclahay biology") oo waan kuu talin doonaa.`;
  }

  return en
    ? `I'm not sure about that specific question, but I can help with:\n\n• Any of the **6 JUST faculties** and their programs\n• **Career paths** after graduation\n• Using the **Quiz**, **Discover**, or **Browse**\n• **How to apply** to JUST\n\nWhat would you like to know?`
    : `Su'aashaas ma aqaan si buuxda, laakiin waan kaa caawin karaa:\n\n• **6-da kulliyadood** ee JUST iyo barnaamijyadooda\n• **Jidadka xirfadda**\n• **Imtixaanka**, **Sahami**, ama **Fiiri Kulliyadaha**\n• **Sida loo codsado** JUST\n\nMaxaad rabtaa inaad ogaato?`;
}

async function callOpenAI(messages, lang) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = import.meta.env.VITE_OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: buildSystemPrompt(lang) }, ...messages],
      max_tokens: 600,
      temperature: 0.65,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

export function hasOpenAIKey() {
  return Boolean(import.meta.env.VITE_OPENAI_API_KEY?.trim());
}

export async function sendChatMessage(userText, history, lang) {
  const userMessage = { role: 'user', content: userText };

  try {
    const aiReply = await callOpenAI([...history, userMessage], lang);
    if (aiReply) {
      return { text: aiReply, source: 'openai' };
    }
  } catch (err) {
    if (hasOpenAIKey()) throw err;
  }

  return { text: localReply(userText, lang), source: 'local' };
}
