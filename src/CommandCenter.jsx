import { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import { theme, TAGS, BRANCHES, PRIORITIES, STATUSES, SUPABASE_URL, SUPABASE_KEY } from './theme.js';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const d = theme.colors.dark;

const glass = {
  background: d.card,
  backdropFilter: 'blur(16px)',
  border: `1px solid ${d.border}`,
  borderRadius: '16px',
};

const s = {
  wrap: {
    height: '100%', display: 'flex', flexDirection: 'column',
    background: d.bg, color: d.text, direction: 'rtl', overflow: 'hidden',
  },
  header: {
    padding: '20px', flexShrink: 0,
    background: 'linear-gradient(135deg, rgba(139,90,121,0.15), rgba(8,12,24,0.9))',
    borderBottom: `1px solid ${d.border}`,
  },
  headerTitle: {
    fontSize: '20px', fontWeight: 700, color: d.heading,
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  headerSub: { fontSize: '12px', color: '#888', marginTop: '4px' },
  tabs: {
    display: 'flex', gap: '4px', padding: '12px 16px', flexShrink: 0,
    overflowX: 'auto',
  },
  tab: (active) => ({
    padding: '8px 16px', borderRadius: '20px', border: 'none',
    fontSize: '13px', fontWeight: active ? 600 : 400, cursor: 'pointer',
    fontFamily: theme.fonts.main, whiteSpace: 'nowrap', transition: 'all 0.2s',
    ...(active
      ? { background: d.accent, color: 'white', boxShadow: `0 0 12px ${d.glow}` }
      : { background: d.card, color: d.text, border: `1px solid ${d.border}` }),
  }),
  content: { flex: 1, overflow: 'auto', padding: '0 16px 16px' },
  // Quick intake
  intakeBox: {
    ...glass, padding: '16px', marginBottom: '12px',
  },
  textarea: {
    width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)',
    border: `1px solid ${d.border}`, borderRadius: '12px', color: d.text,
    fontSize: '14px', resize: 'none', outline: 'none', direction: 'rtl',
    fontFamily: theme.fonts.main, minHeight: '80px',
  },
  tagRow: {
    display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px',
  },
  tagBtn: (active) => ({
    padding: '4px 12px', borderRadius: '14px', fontSize: '12px',
    border: active ? `1px solid ${d.accent}` : `1px solid ${d.border}`,
    background: active ? `${d.accent}33` : 'transparent',
    color: active ? d.accent : d.text, cursor: 'pointer',
    fontFamily: theme.fonts.main,
  }),
  submitBtn: {
    marginTop: '10px', padding: '10px 24px', borderRadius: '12px',
    border: 'none', background: d.accent, color: 'white',
    fontSize: '14px', fontWeight: 600, cursor: 'pointer',
    fontFamily: theme.fonts.main, boxShadow: `0 0 16px ${d.glow}`,
  },
  micBtn: (recording) => ({
    width: '40px', height: '40px', borderRadius: '50%', border: 'none',
    background: recording ? '#e74c3c' : d.card,
    color: recording ? 'white' : d.text,
    fontSize: '18px', cursor: 'pointer',
    boxShadow: recording ? '0 0 20px rgba(231,76,60,0.5)' : 'none',
    transition: 'all 0.2s',
    border: `1px solid ${d.border}`,
  }),
  // Cards
  noteCard: {
    ...glass, padding: '14px', marginBottom: '10px',
  },
  noteTag: {
    display: 'inline-block', padding: '2px 10px', borderRadius: '10px',
    fontSize: '11px', background: `${d.accent}33`, color: d.accent,
    marginLeft: '8px',
  },
  noteContent: { fontSize: '14px', lineHeight: '1.6', marginTop: '8px' },
  noteDate: { fontSize: '11px', color: '#666', marginTop: '6px' },
  // Questionnaire
  qCard: (priority) => ({
    ...glass, padding: '14px', marginBottom: '10px',
    borderRight: `3px solid ${priority === 'גבוהה' ? '#e74c3c' : priority === 'בינונית' ? '#f39c12' : '#27ae60'}`,
  }),
  qBranch: {
    fontSize: '11px', color: d.accent, marginBottom: '4px',
  },
  qQuestion: { fontSize: '14px', fontWeight: 500, color: d.heading },
  qAnswer: {
    marginTop: '8px', padding: '8px 12px', background: 'rgba(255,255,255,0.03)',
    borderRadius: '8px', fontSize: '13px', color: d.text,
  },
  qMeta: {
    display: 'flex', gap: '8px', marginTop: '8px', fontSize: '11px', color: '#666',
  },
  statusBadge: (status) => ({
    padding: '2px 8px', borderRadius: '8px', fontSize: '11px',
    background: status === 'סגור' ? '#27ae6033' : status === 'בתהליך' ? '#f39c1233' : `${d.accent}33`,
    color: status === 'סגור' ? '#27ae60' : status === 'בתהליך' ? '#f39c12' : d.accent,
  }),
  // Stats
  statGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' },
  statCard: {
    ...glass, padding: '16px', textAlign: 'center',
  },
  statNum: { fontSize: '28px', fontWeight: 700, color: d.accent },
  statLabel: { fontSize: '12px', color: '#888', marginTop: '4px' },
  progressBar: {
    height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.1)',
    marginTop: '8px', overflow: 'hidden',
  },
  progressFill: (pct) => ({
    height: '100%', borderRadius: '3px', width: `${pct}%`,
    background: `linear-gradient(90deg, ${d.accent}, ${theme.colors.secondary})`,
    transition: 'width 0.5s',
  }),
  filterRow: {
    display: 'flex', gap: '6px', marginBottom: '12px', flexWrap: 'wrap',
  },
  emptyState: {
    textAlign: 'center', padding: '40px 20px', color: '#666',
  },
};

export default function CommandCenter() {
  const [tab, setTab] = useState('intake');
  const [notes, setNotes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [facts, setFacts] = useState([]);
  const [intakeText, setIntakeText] = useState('');
  const [intakeTag, setIntakeTag] = useState('כללי');
  const [filterTag, setFilterTag] = useState(null);
  const [filterBranch, setFilterBranch] = useState(null);
  const [filterStatus, setFilterStatus] = useState(null);
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const [n, q, f] = await Promise.all([
      supabase.from('inbox_notes').select('*').order('created_at', { ascending: false }),
      supabase.from('questionnaire').select('*').order('priority', { ascending: true }),
      supabase.from('learned_facts').select('*'),
    ]);
    if (n.data) setNotes(n.data);
    if (q.data) setQuestions(q.data);
    if (f.data) setFacts(f.data);
  };

  const handleSubmitNote = async () => {
    if (!intakeText.trim()) return;
    const { error } = await supabase.from('inbox_notes').insert({
      content: intakeText.trim(),
      tag: intakeTag,
      source: 'manual',
    });
    if (!error) {
      setIntakeText('');
      loadData();
    }
  };

  const toggleRecording = () => {
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('הדפדפן לא תומך בזיהוי קולי'); return; }
    const r = new SR();
    r.lang = 'he-IL';
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let transcript = '';
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      setIntakeText(transcript);
    };
    r.onerror = () => setRecording(false);
    r.onend = () => setRecording(false);
    r.start();
    recognitionRef.current = r;
    setRecording(true);
  };

  const filteredNotes = filterTag ? notes.filter(n => n.tag === filterTag) : notes;
  const filteredQ = questions.filter(q =>
    (!filterBranch || q.branch === filterBranch) &&
    (!filterStatus || q.status === filterStatus)
  );

  const totalQ = questions.length;
  const closedQ = questions.filter(q => q.status === 'סגור').length;
  const fillPct = totalQ ? Math.round((closedQ / totalQ) * 100) : 0;
  const highP = questions.filter(q => q.priority === 'גבוהה' && q.status !== 'סגור').length;

  const tabItems = [
    { key: 'intake', label: '📥 קליטה' },
    { key: 'inbox', label: '📋 תיבת קליטה' },
    { key: 'questionnaire', label: '❓ שאלון פערים' },
    { key: 'stats', label: '📊 סטטיסטיקה' },
  ];

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.headerTitle}>🧠 מרכז פיקוד</div>
        <div style={s.headerSub}>SeelD — מערכת ניהול ידע</div>
      </div>

      <div style={s.tabs}>
        {tabItems.map(t => (
          <button key={t.key} style={s.tab(tab === t.key)} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={s.content}>
        {tab === 'intake' && <IntakeTab
          text={intakeText} setText={setIntakeText}
          tag={intakeTag} setTag={setIntakeTag}
          onSubmit={handleSubmitNote}
          recording={recording} toggleRecording={toggleRecording}
        />}
        {tab === 'inbox' && <InboxTab notes={filteredNotes} filterTag={filterTag} setFilterTag={setFilterTag} />}
        {tab === 'questionnaire' && <QuestionnaireTab
          questions={filteredQ}
          filterBranch={filterBranch} setFilterBranch={setFilterBranch}
          filterStatus={filterStatus} setFilterStatus={setFilterStatus}
        />}
        {tab === 'stats' && <StatsTab
          totalQ={totalQ} closedQ={closedQ} fillPct={fillPct}
          highP={highP} notes={notes} questions={questions} facts={facts}
        />}
      </div>
    </div>
  );
}

function IntakeTab({ text, setText, tag, setTag, onSubmit, recording, toggleRecording }) {
  return (
    <div style={s.intakeBox}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
        <textarea style={s.textarea} value={text} onChange={e => setText(e.target.value)}
          placeholder="הקלד או הקלט תוכן חדש..." />
        <button style={s.micBtn(recording)} onClick={toggleRecording}>
          {recording ? '⏹' : '🎙'}
        </button>
      </div>
      <div style={s.tagRow}>
        {TAGS.map(t => (
          <button key={t} style={s.tagBtn(tag === t)} onClick={() => setTag(t)}>{t}</button>
        ))}
      </div>
      <button style={s.submitBtn} onClick={onSubmit}>שמור בתיבת קליטה</button>
    </div>
  );
}

function InboxTab({ notes, filterTag, setFilterTag }) {
  return (
    <>
      <div style={s.filterRow}>
        <button style={s.tagBtn(!filterTag)} onClick={() => setFilterTag(null)}>הכל</button>
        {TAGS.map(t => (
          <button key={t} style={s.tagBtn(filterTag === t)} onClick={() => setFilterTag(t)}>{t}</button>
        ))}
      </div>
      {notes.length === 0 ? (
        <div style={s.emptyState}>אין פריטים עדיין</div>
      ) : notes.map(n => (
        <div key={n.id} style={s.noteCard}>
          <div>
            <span style={s.noteTag}>{n.tag}</span>
            {n.source && <span style={{ ...s.noteTag, background: 'rgba(255,255,255,0.05)' }}>{n.source}</span>}
          </div>
          <div style={s.noteContent}>{n.content}</div>
          <div style={s.noteDate}>{n.created_at ? new Date(n.created_at).toLocaleString('he-IL') : ''}</div>
        </div>
      ))}
    </>
  );
}

function QuestionnaireTab({ questions, filterBranch, setFilterBranch, filterStatus, setFilterStatus }) {
  return (
    <>
      <div style={s.filterRow}>
        <button style={s.tagBtn(!filterBranch)} onClick={() => setFilterBranch(null)}>כל הענפים</button>
        {BRANCHES.map(b => (
          <button key={b} style={s.tagBtn(filterBranch === b)} onClick={() => setFilterBranch(b)}>{b}</button>
        ))}
      </div>
      <div style={{ ...s.filterRow, marginBottom: '16px' }}>
        <button style={s.tagBtn(!filterStatus)} onClick={() => setFilterStatus(null)}>כל הסטטוסים</button>
        {STATUSES.map(st => (
          <button key={st} style={s.tagBtn(filterStatus === st)} onClick={() => setFilterStatus(st)}>{st}</button>
        ))}
      </div>
      {questions.length === 0 ? (
        <div style={s.emptyState}>אין שאלות</div>
      ) : questions.map(q => (
        <div key={q.id} style={s.qCard(q.priority)}>
          <div style={s.qBranch}>{q.branch}</div>
          <div style={s.qQuestion}>{q.question_text}</div>
          {q.answer && <div style={s.qAnswer}>{q.answer}</div>}
          <div style={s.qMeta}>
            <span style={s.statusBadge(q.status)}>{q.status}</span>
            <span>עדיפות: {q.priority}</span>
          </div>
        </div>
      ))}
    </>
  );
}

function StatsTab({ totalQ, closedQ, fillPct, highP, notes, questions, facts }) {
  const branchStats = BRANCHES.map(b => {
    const bq = questions.filter(q => q.branch === b);
    const closed = bq.filter(q => q.status === 'סגור').length;
    return { branch: b, total: bq.length, closed, pct: bq.length ? Math.round((closed / bq.length) * 100) : 0 };
  }).filter(b => b.total > 0);

  return (
    <>
      <div style={s.statGrid}>
        <div style={s.statCard}>
          <div style={s.statNum}>{fillPct}%</div>
          <div style={s.statLabel}>אחוז מילוי</div>
          <div style={s.progressBar}><div style={s.progressFill(fillPct)} /></div>
        </div>
        <div style={s.statCard}>
          <div style={s.statNum}>{highP}</div>
          <div style={s.statLabel}>פערים בעדיפות גבוהה</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statNum}>{notes.length}</div>
          <div style={s.statLabel}>פריטי קליטה</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statNum}>{facts.length}</div>
          <div style={s.statLabel}>עובדות שנלמדו</div>
        </div>
      </div>

      <div style={{ ...glass, padding: '16px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600, color: d.heading, marginBottom: '12px' }}>
          מצב לפי ענף
        </div>
        {branchStats.length === 0 ? (
          <div style={s.emptyState}>אין נתונים</div>
        ) : branchStats.map(b => (
          <div key={b.branch} style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
              <span style={{ color: d.text }}>{b.branch}</span>
              <span style={{ color: '#888' }}>{b.closed}/{b.total} ({b.pct}%)</span>
            </div>
            <div style={s.progressBar}><div style={s.progressFill(b.pct)} /></div>
          </div>
        ))}
      </div>
    </>
  );
}
