import type {ReactNode} from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import Heading from "@theme/Heading";

import styles from "./index.module.css";

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx("hero", styles.heroBanner)}>
      <div className="container">
        <img
          src="img/bloom_logo_icon.png"
          alt="Bloom Logo"
          style={{width: "120px", marginBottom: "20px"}}
        />
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle" style={{fontWeight: "bold", fontSize: "1.5rem"}}>
          {siteConfig.tagline}
        </p>
        <p className="hero__subtitle">
          고민을 성장으로 피워내는 리더십 심리 코칭 서비스
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro"
          >
            Bloom 시작하기
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="고민을 성장으로 피워내다"
      description="리더들을 위한 1:1 심리 세이프하우스, Bloom"
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
