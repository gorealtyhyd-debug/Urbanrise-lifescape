export function PauseIcon({paused}: {paused: boolean}) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" className="size-3.5 fill-current">
      <path d={paused ? 'M3 1l10 6-10 6z' : 'M2 1h3v12H2zM9 1h3v12H9z'} />
    </svg>
  );
}
