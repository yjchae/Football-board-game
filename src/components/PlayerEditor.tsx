import { useRef, useState } from 'react';
import { canScanCards, scanCard } from '../ai/engine';
import { guessRole } from '../ai/parse';
import { traitsOf } from '../domain/playerFactory';
import type { Player, PlayerTraits, Role } from '../domain/types';
import { useStore } from '../store/useStore';
import { dataUrlToBase64, resizeImage } from '../utils/image';
import { STAT_LABELS } from './PlayerCard';
import { AXES, clamp, TraitRadar } from './TraitRadar';

// ─────────────────────────────────────────────
// 선수 등록/수정 창
// 1) 카드 사진 찍기 → 2) AI가 카드 읽기 → 3) 확인 후 저장
// ─────────────────────────────────────────────

type Draft = Omit<Player, 'id'> & { id?: string };

const EMPTY: Draft = {
  name: '',
  number: 0,
  role: 'MF',
  position: 'CM',
  overall: 70,
  stats: { pace: 70, shooting: 70, passing: 70, dribbling: 70, defending: 70, physical: 70 },
};

const ROLES: { value: Role; label: string }[] = [
  { value: 'GK', label: '골키퍼' },
  { value: 'DF', label: '수비수' },
  { value: 'MF', label: '미드필더' },
  { value: 'FW', label: '공격수' },
];

interface Props {
  initial?: Player;
  onSave(player: Draft): void;
  onDelete?(): void;
  onClose(): void;
}

export function PlayerEditor({ initial, onSave, onDelete, onClose }: Props) {
  const settings = useStore((s) => s.settings);
  const [draft, setDraft] = useState<Draft>(initial ?? EMPTY);
  const [scanImage, setScanImage] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'error'; text?: string }>({ kind: 'idle' });
  // 카메라로 바로 찍기 / 앨범에서 고르기 — 입력을 두 개로 나눠야 휴대폰에서 둘 다 고를 수 있다
  const cameraRef = useRef<HTMLInputElement>(null);
  const albumRef = useRef<HTMLInputElement>(null);
  const firstTraitRef = useRef<HTMLInputElement>(null);
  const scanEnabled = canScanCards(settings);

  const patch = (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p }));
  const patchStat = (key: keyof Player['stats'], value: number) =>
    setDraft((d) => ({ ...d, stats: { ...d.stats, [key]: value } }));
  // 특성: 처음 움직이면 지금 값 전체를 저장하고 '직접 조정'으로 (안 움직이면 traits는 그대로 → 능력치를 따라 추정)
  const patchTrait = (key: keyof PlayerTraits, value: number) =>
    setDraft((d) => ({ ...d, traits: { ...traitsOf(d), [key]: value }, traitSource: 'manual' }));
  // 되돌리기: 열 때 값으로. 처음부터 직접 조정이었으면 두 필드를 지워 추정값으로
  const initialManual = initial?.traitSource === 'manual';
  const resetTraits = initialManual ? undefined : initial?.traits;
  const resetSource = initialManual ? undefined : initial?.traitSource;
  const traitsChanged = draft.traits !== resetTraits || draft.traitSource !== resetSource;
  const traitValues = traitsOf(draft);
  function resetTrait() {
    setDraft((d) => ({ ...d, traits: resetTraits, traitSource: resetSource }));
    firstTraitRef.current?.focus();
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    try {
      // 저장용 썸네일과 AI 판독용 큰 이미지를 따로 만든다
      const [thumb, big] = await Promise.all([resizeImage(file, 320, 0.8), resizeImage(file, 1280, 0.85)]);
      patch({ photo: thumb });
      setScanImage(big);
      if (scanEnabled) await runScan(big);
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : '사진 처리 실패' });
    }
  }

  async function runScan(image = scanImage) {
    if (!image) return;
    setStatus({ kind: 'busy', text: 'AI가 카드를 읽고 있어요…' });
    try {
      const card = await scanCard(settings, dataUrlToBase64(image));
      patch(card);
      setStatus({ kind: 'ok', text: '카드를 읽었어요! 틀린 곳이 있으면 고쳐 주세요.' });
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : '카드 인식 실패' });
    }
  }

  const valid = draft.name.trim().length > 0;

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <header className="modal__head">
          <h3>{initial ? '선수 수정' : '새 선수 등록'}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="닫기">✕</button>
        </header>

        {initial && (
          <>
            <TraitRadar player={draft} />
            <div className="trait-radar__head">
              <span className="field-label">특성 직접 조정</span>
              <span className="spacer" />
              <button type="button" className="btn btn--ghost btn--inline" disabled={!traitsChanged} onClick={resetTrait} data-testid="trait-reset">
                {initialManual ? '추정값으로 되돌리기' : '되돌리기'}
              </button>
            </div>
            <div className="stat-sliders" data-testid="trait-sliders">
              {AXES.map(([key, lines], i) => {
                const value = clamp(traitValues[key]);
                return (
                  <label key={key} className="field">
                    <span>{lines.join(' ')} <b>{value}%</b></span>
                    <input
                      ref={i === 0 ? firstTraitRef : undefined}
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={value}
                      aria-valuetext={`${value}%`}
                      onChange={(e) => patchTrait(key, Number(e.target.value))}
                    />
                  </label>
                );
              })}
            </div>
          </>
        )}

        {/* ── 1. 카드 사진 */}
        <section className="scan">
          <div className="scan__photo">
            {draft.photo ? <img src={draft.photo} alt="카드 사진" /> : <span>📸<br />카드 사진</span>}
          </div>
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            data-testid="player-camera"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = ''; // 같은 사진을 다시 골라도 동작하도록
            }}
          />
          <input
            ref={albumRef}
            type="file"
            accept="image/*"
            hidden
            data-testid="player-album"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <div className="scan__info">
            <div className="scan__pick">
              <button type="button" className="btn btn--primary" onClick={() => cameraRef.current?.click()}>
                📷 {draft.photo ? '다시 찍기' : '사진 찍기'}
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => albumRef.current?.click()}>
                🖼️ 앨범에서 선택
              </button>
            </div>
            <p>실물 카드를 밝은 곳에서 정면으로 찍거나, 앨범에서 사진을 골라 주세요.</p>
            {scanEnabled ? (
              <button className="btn btn--ghost" disabled={!scanImage || status.kind === 'busy'} onClick={() => runScan()}>
                🤖 AI로 다시 읽기
              </button>
            ) : (
              <p className="muted small">AI 키를 설정하면 카드 정보를 자동으로 읽어요. 지금은 직접 입력해 주세요.</p>
            )}
            {status.text && <p className={`status status--${status.kind}`}>{status.text}</p>}
          </div>
        </section>

        {/* ── 2. 기본 정보 */}
        <div className="form-grid">
          <label className="field field--wide">
            <span>이름</span>
            <input value={draft.name} onChange={(e) => patch({ name: e.target.value })} placeholder="선수 이름" />
          </label>
          <label className="field">
            <span>등번호</span>
            <input type="number" min={0} max={99} value={draft.number} onChange={(e) => patch({ number: Number(e.target.value) })} />
          </label>
          <label className="field">
            <span>카드 포지션</span>
            <input
              value={draft.position}
              onChange={(e) => {
                const position = e.target.value.toUpperCase();
                patch({ position, role: guessRole(position) });
              }}
              placeholder="ST, CM, CB…"
            />
          </label>
          <div className="field field--wide">
            <span>역할</span>
            <div className="seg">
              {ROLES.map((r) => (
                <button key={r.value} type="button" className={draft.role === r.value ? 'on' : ''} onClick={() => patch({ role: r.value })}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <label className="field field--wide">
            <span>종합 능력치 <b>{draft.overall}</b></span>
            <input type="range" min={1} max={99} value={draft.overall} onChange={(e) => patch({ overall: Number(e.target.value) })} />
          </label>
        </div>

        {/* ── 3. 세부 능력치 */}
        <div className="stat-sliders">
          {STAT_LABELS.map(([key, label]) => (
            <label key={key} className="field">
              <span>{label} <b>{draft.stats[key]}</b></span>
              <input type="range" min={1} max={99} value={draft.stats[key]} onChange={(e) => patchStat(key, Number(e.target.value))} />
            </label>
          ))}
        </div>

        <footer className="modal__foot">
          {onDelete && (
            <button className="btn btn--danger" onClick={onDelete}>삭제</button>
          )}
          <span className="spacer" />
          <button className="btn btn--ghost" onClick={onClose}>취소</button>
          <button className="btn btn--primary" disabled={!valid} onClick={() => onSave({ ...draft, name: draft.name.trim() })}>
            저장
          </button>
        </footer>
      </div>
    </div>
  );
}
