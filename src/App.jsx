import { useState } from 'react';
import LennyChat from './LennyChat.jsx';
import CommandCenter from './CommandCenter.jsx';
import { theme } from './theme.js';

const styles = {
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: theme.fonts.main,
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
  nav: {
    display: 'flex',
    borderTop: '1px solid rgba(139,90,121,0.2)',
    background: '#FFFFFF',
    zIndex: 100,
    flexShrink: 0,
  },
  navBtn: (active) => ({
    flex: 1,
    padding: '12px 0 10px',
    border: 'none',
    background: active ? theme.colors.background : '#FFFFFF',
    color: active ? theme.colors.primary : '#999',
    fontSize: '13px',
    fontWeight: active ? 600 : 400,
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    transition: 'all 0.2s',
    fontFamily: theme.fonts.main,
  }),
  navIcon: {
    fontSize: '20px',
  },
};

function App() {
  const [screen, setScreen] = useState('chat');

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {screen === 'chat' ? <LennyChat /> : <CommandCenter />}
      </div>
      <nav style={styles.nav}>
        <button style={styles.navBtn(screen === 'chat')} onClick={() => setScreen('chat')}>
          <span style={styles.navIcon}>💬</span>
          <span>לני צ׳אט</span>
        </button>
        <button style={styles.navBtn(screen === 'command')} onClick={() => setScreen('command')}>
          <span style={styles.navIcon}>🧠</span>
          <span>מרכז פיקוד</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
