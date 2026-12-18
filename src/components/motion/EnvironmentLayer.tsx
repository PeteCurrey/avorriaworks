import s from './EnvironmentLayer.module.css';

/** The one fixed environment layer behind everything. 96s cycle, negative delay. */
export function EnvironmentLayer() {
  return (
    <div className={s.env} aria-hidden="true">
      <div className={s.drift} />
    </div>
  );
}
