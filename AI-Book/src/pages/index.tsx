import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroColumnImage}>
        <img src="/img/Ai.jpeg" alt="AI" className={styles.heroImage} />
      </div>
      <div className={styles.heroColumnText}>
        <Heading as="h1" className={styles.heroTitle}>
          Physical AI & Humanoid Robotics
        </Heading>
        <p className={styles.heroTagline}>
          From Digital Intelligence to Embodied Intelligence
        </p>
        <div>
          <Link
            className={styles.heroButton}
            to="/docs/intro">
            Start Learning
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description="A textbook on building Physical AI and Humanoid Robotics.">
      <main>
        <HomepageHero />
      </main>
    </Layout>
  );
}
