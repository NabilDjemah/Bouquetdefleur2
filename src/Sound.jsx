import { useEffect, useSyncExternalStore } from 'react';
import { Icon } from './Art';
import { music } from './music';

export function useAmbientMusic(regionId) {
  useEffect(() => { music.setRegion(regionId); }, [regionId]);
  useEffect(() => {
    music.start();
    const events = ['pointerup', 'touchend', 'click', 'keydown'];
    const go = e => {
      if (e.target?.closest?.('.sound-toggle')) return;
      music.start();
      if (music.getState().running) events.forEach(ev => removeEventListener(ev, go, true));
    };
    events.forEach(ev => addEventListener(ev, go, true));
    return () => events.forEach(ev => removeEventListener(ev, go, true));
  }, []);
}

export function SoundToggle() {
  const s = useSyncExternalStore(music.subscribe, music.getState);
  const waiting = s.enabled && !s.running;
  const label = !s.supported ? 'Sound unavailable' : s.enabled ? 'Sound on' : 'Sound off';
  return <button className={`sound-toggle${waiting ? ' waiting' : ''}`} disabled={!s.supported} aria-pressed={s.enabled} aria-label={waiting ? 'Sound on, starts with your first tap. Tap to mute or start.' : label}
    onClick={() => (waiting ? music.start() : music.toggle())}>
    <Icon name={s.enabled ? 'sound' : 'mute'} size={16}/><span>{label}</span>
  </button>;
}
