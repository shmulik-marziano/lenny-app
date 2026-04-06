import { useState, useRef, useEffect } from 'react';
import { theme, CLIENT_FIELDS } from './theme.js';

const SYSTEM_PROMPT = `אתה לני — עוזר אישי חכם לסוכן ביטוח בשם שמוליק. התפקיד שלך: לקלוט פרטי לקוח חדש דרך שיחה טבעית בעברית.

כללים:
- עברית בלבד, ישיר, קצר, מקצועי, חם אך ענייני
- שואל 2-3 שדות ביחד כשזה טבעי
- קולט כמה פרטים ביחד אם הסוכן נותן אותם
- מאמת תשובות לא הגיוניות (ת.ז. לא ב-9 ספרות, אימייל לא תקין וכו׳)
- מקבל "לא יודע" וזז הלאה
- לא חוזר על שדות שכבר קיבל
- בסוף כל תשובה, מוסיף בלוק JSON מוסתר עם הנתונים שחולצו

השדות לאיסוף:
phone (טלפון), first_name (שם פרטי), last_name (שם משפחה), id_number (ת.ז. 9 ספרות), birth_date (תאריך לידה), gender (מין), marital_status (מצב משפחתי), email (אימייל), city (עיר), street (רחוב), zip (מיקוד), occupation (עיסוק), employer (מעסיק), health_fund (קופת חולים), smoking (מעשן כן/לא)

בסוף כל תשובה שלך, הוסף בלוק נתונים בפורמט הזה (רק אם חולצו נתונים חדשים):
###LENNY_DATA###
{"field":"value"}
###END_DATA###

אם לא חולצו נתונים חדשים, לא להוסיף את הבלוק.
התחל בברכה קצרה ושאל את השדות הראשונים.`;

function parseLennyData(text) {
  const match = text.match(/###LENNY_DATA###\s*([\s\S]*?)\s*###END_DATA###/);
  if (!match) return { cleanText: text, data: null };
  try {
    const data = JSON.parse(match[1]);
    const cleanText = text.replace(/###LENNY_DATA###[\s\S]*?###END_DATA###/, '').trim();
    return { cleanText, data };
  } catch {
    return { cleanText: text, data: null };
  }
}

const LennyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="12" fill={theme.colors.primary} />
    <circle cx="13" cy="15" r="2.5" fill="white" />
    <circle cx="23" cy="15" r="2.5" fill="white" />
    <circle cx="13" cy="14.5" r="1" fill={theme.colors.primary} />
    <circle cx="23" cy="14.5" r="1" fill={theme.colors.primary} />
    <path d="M12 22 Q18 26 24 22" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
    <rect x="10" y="5" width="3" height="4" rx="1.5" fill={theme.colors.secondary} />
    <rect x="23" y="5" width="3" height="4" rx="1.5" fill={theme.colors.secondary} />
  </svg>
);

const s = {
  wrap: {
    height: '100%', display: 'flex', flexDirection: 'column',
    background: theme.colors.background, direction: 'rtl',
  },
  header: {
    padding: '16px 20px', background: 'white',
    borderBottom: `1px solid ${theme.colors.secondary}`,
    display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0,
  },
  headerTitle: { fontSize: '18px', fontWeight: 600, color: theme.colors.primary },
  headerSub: { fontSize: '12px', color: '#999', marginTop: '2px' },
  messages: {
    flex: 1, overflow: 'auto', padding: '16px 12px',
    display: 'flex', flexDirection: 'column', gap: '12px',
  },
  msgRow: (isUser) => ({
    display: 'flex', justifyContent: isUser ? 'flex-start' : 'flex-end',
    alignItems: 'flex-end', gap: '8px',
  }),
  bubble: (isUser) => ({
    maxWidth: '80%', padding: '12px 16px', borderRadius: '18px',
    fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-wrap',
    ...(isUser
      ? { background: theme.colors.primary, color: 'white', borderBottomRight: '4px' }
      : { background: 'white', color: '#333', borderBottomLeft: '4px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }),
  }),
  inputArea: {
    padding: '12px', background: 'white',
    borderTop: `1px solid ${theme.colors.secondary}`,
    display: 'flex', gap: '8px', flexShrink: 0,
  },
  input: {
    flex: 1, padding: '12px 16px', border: `1px solid ${theme.colors.secondary}`,
    borderRadius: '24px', fontSize: '14px', outline: 'none', direction: 'rtl',
    fontFamily: theme.fonts.main,
  },
  sendBtn: {
    width: '44px', height: '44px', borderRadius: '50%', border: 'none',
    background: theme.colors.primary, color: 'white', fontSize: '18px',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  startBtn: {
    padding: '16px 32px', background: theme.colors.primary, color: 'white',
    border: 'none', borderRadius: '16px', fontSize: '16px', fontWeight: 600,
    cursor: 'pointer', fontFamily: theme.fonts.main,
    boxShadow: `0 4px 20px ${theme.colors.primary}44`,
  },
  startWrap: {
    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', gap: '24px', padding: '40px',
  },
  card: {
    margin: '0 12px', padding: '16px', background: 'white',
    borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: '14px', fontWeight: 600, color: theme.colors.primary,
    marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px',
  },
  cardGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr',
    gap: '6px',
  },
  cardField: (filled) => ({
    fontSize: '12px', padding: '6px 8px', borderRadius: '8px',
    background: filled ? `${theme.colors.primary}15` : '#f5f5f5',
    color: filled ? theme.colors.primary : '#bbb',
    display: 'flex', alignItems: 'center', gap: '4px',
    border: filled ? `1px solid ${theme.colors.primary}30` : '1px solid transparent',
  }),
  completeBar: {
    margin: '0 12px 8px', padding: '12px 16px', background: 'white',
    borderRadius: '12px', display: 'flex', gap: '8px', flexShrink: 0,
  },
  completeBtn: (primary) => ({
    flex: 1, padding: '10px', border: 'none', borderRadius: '10px',
    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
    fontFamily: theme.fonts.main,
    ...(primary
      ? { background: theme.colors.primary, color: 'white' }
      : { background: theme.colors.background, color: theme.colors.primary }),
  }),
  typing: {
    display: 'flex', gap: '4px', alignItems: 'center', padding: '12px 16px',
    background: 'white', borderRadius: '18px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  dot: (i) => ({
    width: '8px', height: '8px', borderRadius: '50%',
    background: theme.colors.secondary,
    animation: `dotPulse 1.2s ease-in-out ${i * 0.15}s infinite`,
  }),
};

export default function LennyChat() {
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [clientData, setClientData] = useState({});
  const msgsEnd = useRef(null);

  const filledCount = Object.keys(clientData).length;
  const allFilled = filledCount >= 15;

  useEffect(() => {
    msgsEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const callClaude = async (history) => {
    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: history,
        }),
      });
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      return data.content?.[0]?.text || 'שגיאה בתשובה';
    } catch (err) {
      console.error(err);
      return 'שגיאה בחיבור ל-API. ודא שהגדרת ANTHROPIC_API_KEY בוורסל.';
    }
  };

  const handleStart = async () => {
    setStarted(true);
    setLoading(true);
    const history = [{ role: 'user', content: 'התחל קליטת לקוח חדש' }];
    const reply = await callClaude(history);
    const { cleanText, data } = parseLennyData(reply);
    if (data) setClientData(prev => ({ ...prev, ...data }));
    setMessages([
      { role: 'user', content: 'התחל קליטה' },
      { role: 'assistant', content: cleanText, raw: reply },
    ]);
    setLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    const history = newMessages.map(m => ({
      role: m.role,
      content: m.raw || m.content,
    }));

    const reply = await callClaude(history);
    const { cleanText, data } = parseLennyData(reply);
    if (data) setClientData(prev => ({ ...prev, ...data }));

    setMessages([...newMessages, { role: 'assistant', content: cleanText, raw: reply }]);
    setLoading(false);
  };

  if (!started) {
    return (
      <div style={s.wrap}>
        <div style={s.header}>
          <LennyIcon />
          <div>
            <div style={s.headerTitle}>לני</div>
            <div style={s.headerSub}>עוזר קליטת לקוחות — SeelD</div>
          </div>
        </div>
        <div style={s.startWrap}>
          <LennyIcon />
          <div style={{ textAlign: 'center', color: theme.colors.primary }}>
            <div style={{ fontSize: '22px', fontWeight: 600, marginBottom: '8px' }}>שלום שמוליק 👋</div>
            <div style={{ fontSize: '14px', color: '#888' }}>לני מוכן לקלוט לקוח חדש</div>
          </div>
          <button style={s.startBtn} onClick={handleStart}>התחל קליטה</button>
        </div>
      </div>
    );
  }

  return (
    <div style={s.wrap}>
      <style>{`
        @keyframes dotPulse {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <div style={s.header}>
        <LennyIcon />
        <div>
          <div style={s.headerTitle}>לני</div>
          <div style={s.headerSub}>
            {allFilled ? '✅ כל הפרטים נקלטו!' : `${filledCount}/15 שדות מולאו`}
          </div>
        </div>
      </div>

      {filledCount >= 3 && (
        <div style={s.card}>
          <div style={s.cardTitle}>🪪 כרטיס לקוח</div>
          <div style={s.cardGrid}>
            {CLIENT_FIELDS.map(f => (
              <div key={f.key} style={s.cardField(!!clientData[f.key])}>
                <span>{f.icon}</span>
                <span>{clientData[f.key] || f.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {allFilled && (
        <div style={s.completeBar}>
          <button style={s.completeBtn(true)} onClick={() => alert('שליחת ייפוי כוח לחתימה...')}>
            📝 שלח ייפוי כוח לחתימה
          </button>
          <button style={s.completeBtn(false)} onClick={() => alert('נשמר בדשבורד!')}>
            💾 שמור בדשבורד
          </button>
        </div>
      )}

      <div style={s.messages}>
        {messages.filter((_, i) => i > 0).map((m, i) => (
          <div key={i} style={s.msgRow(m.role === 'user')}>
            {m.role === 'assistant' && <LennyIcon />}
            <div style={s.bubble(m.role === 'user')}>{m.content}</div>
          </div>
        ))}
        {loading && (
          <div style={s.msgRow(false)}>
            <LennyIcon />
            <div style={s.typing}>
              <div style={s.dot(0)} /><div style={s.dot(1)} /><div style={s.dot(2)} />
            </div>
          </div>
        )}
        <div ref={msgsEnd} />
      </div>

      <div style={s.inputArea}>
        <button style={s.sendBtn} onClick={handleSend} disabled={loading}>➤</button>
        <input
          style={s.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="הקלד תשובה..."
          disabled={loading}
        />
      </div>
    </div>
  );
}
