import styles from './styles.module.css';

export interface PackageBadgeGroupProps {
  apiHref?: string;
  packageName?: string;
}

export function PackageBadgeGroup({ apiHref, packageName }: PackageBadgeGroupProps) {
  return (
    <>
      {apiHref && <a className={styles.apiLink} href={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${apiHref}`}>API</a>}
      {packageName && (
        <>
          <img alt="NPM version" className={styles.badge} src={`https://img.shields.io/npm/v/${encodeURIComponent(packageName)}?style=flat-square`} />
          <img alt="NPM license" className={styles.badge} src={`https://img.shields.io/npm/l/${encodeURIComponent(packageName)}?style=flat-square`} />
          <img alt="Bundle size" className={styles.badge} src={`https://img.shields.io/bundlephobia/minzip/${encodeURIComponent(packageName)}?style=flat-square`} />
        </>
      )}
    </>
  );
}
