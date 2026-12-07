import { useEffect, useState } from 'react';
import { LeagueScreen } from './screens/LeagueScreen';
import { MatchScreen } from './screens/MatchScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TeamsScreen } from './screens/TeamsScreen';
import { engineLabel } from './ai/engine';
import { InstallGuide } from './components/InstallGuide';
import { onSaveStatus } from './store/storage';
import { useStore } from './store/useStore';

type Screen = 'teams' | 'match' | 'league' | 'settings';

const NAV: { id: Screen; icon: string; label: string }[] = [
  { id: 'teams', icon: '🃏', label: '팀 관리' },
  { id: 'match', icon: '⚽', label: '경기' },
  { id: 'league', icon: '🏆', label: '리그' },
  { id: 'settings', icon: '⚙️', label: 'AI 설정' },
];

/** 저장된 데이터를 다 불러온 뒤에 화면을 그린다 (불러오기 전에 수정하면 덮어써지는 문제 방지) */
function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() => useStore.persist.hasHydrated());
  useEffect(() => {
    if (useStore.persist.hasHydrated()) setHydrated(true);
    return useStore.persist.onFinishHydration(() => setHydrated(true));
  }, []);
  return hydrated;
}

function useSaveWarning(): [string | null, () => void] {
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => onSaveStatus(setMessage), []);
  return [message, () => setMessage(null)];
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('teams');
  // 바꾸면 경기 화면을 새로 그린다 = 숨겨진 채 진행 중인 일반 경기를 버린다
  const [matchEpoch, setMatchEpoch] = useState(0);
  const settings = useStore((s) => s.settings);
  const hydrated = useHydrated();
  const [saveWarning, dismissSaveWarning] = useSaveWarning();

  if (!hydrated) {
    return (
      <div className="splash">
        <span className="ball-spin">⚽</span>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <span className="logo__ball">⚽</span>
          <span className="logo__text">카드 풋볼<em>LEAGUE</em></span>
        </div>
        <nav className="nav">
          {NAV.map((n) => (
            <button key={n.id} className={screen === n.id ? 'on' : ''} onClick={() => setScreen(n.id)}>
              <span>{n.icon}</span> {n.label}
            </button>
          ))}
        </nav>
        <span className="engine-tag" title="현재 경기 엔진">{engineLabel(settings)}</span>
      </header>

      <main className="main">
        {saveWarning && (
          <div className="save-warning" role="alert" data-testid="save-warning">
            ⚠️ {saveWarning}
            <button className="icon-btn" onClick={dismissSaveWarning} aria-label="닫기">✕</button>
          </div>
        )}
        <InstallGuide variant="banner" />
        {screen === 'teams' && <TeamsScreen />}
        {/* 경기 화면은 다른 탭에서도 숨긴 채 유지해 진행 중인 경기가 멈추지 않는다 (래퍼에 클래스가 없어야 hidden이 CSS에 안 덮인다) */}
        <div hidden={screen !== 'match'}>
          <MatchScreen key={matchEpoch} active={screen === 'match'} goTeams={() => setScreen('teams')} />
        </div>
        {screen === 'league' && <LeagueScreen goTeams={() => setScreen('teams')} endLiveMatch={() => setMatchEpoch((n) => n + 1)} />}
        {screen === 'settings' && <SettingsScreen />}
      </main>
    </div>
  );
}
