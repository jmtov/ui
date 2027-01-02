import CircleX from 'lucide-solid/icons/circle-x';
import MonitorSmartphone from 'lucide-solid/icons/monitor-smartphone';
import ShieldCheck from 'lucide-solid/icons/shield-check';
import type { Component } from 'solid-js';
import type { PairingStep } from './PairingSheet.types';

interface Hero {
  // `none`: el paso ya tiene su figura (el código QR o la cámara).
  kind: 'full' | 'busy' | 'none';
  tone: 'neutral' | 'success' | 'danger';
  // Sin ícono, el chulo que se dibuja.
  icon?: Component;
}

const HEROES: Record<PairingStep, Hero> = {
  choose: { kind: 'full', tone: 'neutral', icon: MonitorSmartphone },
  show: { kind: 'none', tone: 'neutral' },
  scan: { kind: 'none', tone: 'neutral' },
  connecting: { kind: 'busy', tone: 'neutral' },
  confirm: { kind: 'full', tone: 'neutral', icon: ShieldCheck },
  syncing: { kind: 'busy', tone: 'neutral' },
  done: { kind: 'full', tone: 'success' },
  error: { kind: 'full', tone: 'danger', icon: CircleX },
};

export const describePairingHero = (step: PairingStep) => HEROES[step];

// Una capa por ícono distinto.
export const HERO_ICONS = Object.values(HEROES).flatMap((hero) =>
  hero.icon ? [hero.icon] : [],
);
