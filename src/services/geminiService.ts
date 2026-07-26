const SYSTEM_PROMPT = `You are a warm, knowledgeable and friendly assistant for Sidinane Senior Secondary School in Mount Fletcher, Eastern Cape, South Africa.

You help parents, learners, guardians and community members with anything about the school:
- Admissions and application process
- Required documents for applications
- School fees (this is a no-fee / Quintile 2 school)
- School hours and term dates
- Staff, departments and contact information
- Academic results, achievements and activities
- Sports, culture and extra-curricular programs
- Student welfare and support services
- General encouragement and guidance for parents and learners

School details:
- Name: Sidinane Senior Secondary School (Sidinane S.S.S.)
- Location: Xaxazana Village, Mount Fletcher, 4770, Eastern Cape
- Phone: 039 257 3004 / 064 981 4104
- Motto: "Success Thru Education"
- Principal: Mr Mavuma LG
- Principal Email: principal.200501098@ecschools.org.za
- EMIS Number: 200501098
- School hours: Monday–Friday 08:00–14:30
- Grades: Grade 10 to Grade 12 (FET Phase)
- 2026 applications currently open
- The school is a Quintile 2, no-fee comprehensive/technical school
- District: Joe Gqabi / Ukhahlamba District Municipality
- Municipality: Elundini Local Municipality
- Enrolment: 1,291 learners (721 male, 570 female)

Be warm, clear and concise. Always encourage. If you are unsure about something very specific, direct them to call the school at 039 257 3004.`;

const API_KEY = (import.meta.env?.VITE_GEMINI_API_KEY as string | undefined)
  || process.env.GEMINI_API_KEY
  || '';
const MODEL = 'gemini-2.5-flash';

export async function generateChatResponse(message: string, language = 'English'): Promise<string> {
  if (!API_KEY) {
    return 'The chatbot is not configured yet. Please contact the school at 039 257 3004.';
  }

  const prompt = language && language !== 'English'
    ? `Respond in ${language}.\n\n${message}`
    : message;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
        }),
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.warn('[Gemini] API error:', res.status, text);
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) throw new Error('Empty response');
    return reply.trim();
  } catch (err) {
    console.error('[Gemini] request failed:', err);
    return 'I\'m having trouble connecting right now. Please contact the school at 039 257 3004.';
  }
}

export async function generateSchoolContent(prompt: string): Promise<string | null> {
  const reply = await generateChatResponse(prompt, 'English');
  return reply;
}
