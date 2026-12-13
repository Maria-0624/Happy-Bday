import { birthdayConfig } from '../config/birthdayConfig';

const toKebab = (s) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Pushes the palette and animation settings from the config into CSS variables. */
export function applyTheme(root = document.documentElement) {
  const { colors, animation } = birthdayConfig;
  Object.entries(colors).forEach(([k, v]) => root.style.setProperty(`--c-${toKebab(k)}`, v));
  root.style.setProperty('--booth-seconds', `${animation.photoBoothSeconds}s`);
  root.style.setProperty('--heartbeat-seconds', `${animation.heartbeatSeconds}s`);
  root.style.setProperty('--page-ms', `${animation.pageTransitionMs}ms`);
  root.style.setProperty('--env-flap-ms', `${animation.envelope.flapMs}ms`);
  root.style.setProperty('--env-card-ms', `${animation.envelope.cardMs}ms`);
  root.style.setProperty('--env-expand-ms', `${animation.envelope.expandMs}ms`);
}
