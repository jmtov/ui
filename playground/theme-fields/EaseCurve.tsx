import { easePath, type Points } from './ease.utils';

export default function EaseCurve(props: { points: Points; large?: boolean }) {
  return (
    <svg
      class="pg__curve"
      classList={{ 'pg__curve--large': props.large }}
      viewBox="0 -25 100 150"
      aria-hidden="true"
    >
      <path d={easePath(props.points)} />
    </svg>
  );
}
