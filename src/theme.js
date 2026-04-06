export const theme = {
  colors: {
    primary: '#8B5A79',
    secondary: '#D2B0C4',
    background: '#F2E4ED',
    white: '#FFFFFF',
    dark: {
      bg: '#080C18',
      card: 'rgba(255,255,255,0.05)',
      border: 'rgba(255,255,255,0.1)',
      text: '#E0E0E0',
      heading: '#FFFFFF',
      accent: '#8B5A79',
      glow: 'rgba(139,90,121,0.4)',
    }
  },
  fonts: {
    main: "'Rubik', sans-serif",
  }
};

export const TAGS = [
  'לקוח', 'ספק', 'תהליך', 'כלל שטח', 'החלטה',
  'משימה', 'רעיון', 'מסמך', 'מעקב', 'כללי'
];

export const BRANCHES = [
  'זהות', 'לקוחות', 'ספקים', 'מוצרים', 'תהליכים',
  'רגולציה', 'כספים', 'שיווק', 'תשתיות', 'ארכיטקטורה', 'מסמכי שטח'
];

export const PRIORITIES = ['גבוהה', 'בינונית', 'נמוכה'];
export const STATUSES = ['פתוח', 'בתהליך', 'סגור'];

export const CLIENT_FIELDS = [
  { key: 'phone', label: 'טלפון', icon: '📱' },
  { key: 'first_name', label: 'שם פרטי', icon: '👤' },
  { key: 'last_name', label: 'שם משפחה', icon: '👤' },
  { key: 'id_number', label: 'ת.ז.', icon: '🪪' },
  { key: 'birth_date', label: 'תאריך לידה', icon: '🎂' },
  { key: 'gender', label: 'מין', icon: '⚧' },
  { key: 'marital_status', label: 'מצב משפחתי', icon: '💍' },
  { key: 'email', label: 'אימייל', icon: '✉️' },
  { key: 'city', label: 'עיר', icon: '🏙️' },
  { key: 'street', label: 'רחוב', icon: '🏠' },
  { key: 'zip', label: 'מיקוד', icon: '📮' },
  { key: 'occupation', label: 'עיסוק', icon: '💼' },
  { key: 'employer', label: 'מעסיק', icon: '🏢' },
  { key: 'health_fund', label: 'קופת חולים', icon: '🏥' },
  { key: 'smoking', label: 'מעשן', icon: '🚬' },
];

export const SUPABASE_URL = 'https://lvifatyksqizwcutfbqp.supabase.co';
export const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2aWZhdHlrc3FpendjdXRmYnFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MDg3NTIsImV4cCI6MjA4OTE4NDc1Mn0.a1ECWY9SDwMveRvi1zj7bA2b7U6BvRv0Mh0rMysg40E';
