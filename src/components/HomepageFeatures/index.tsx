import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import { Heart, Activity, Flower2, type LucideIcon } from 'lucide-react';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Icon: LucideIcon;
  description: ReactNode;
  link: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Connect',
    Icon: Heart,
    description: (
      <>
        고민을 기록하는 과정에서 자신의 감정을 객관화하고 진정한 자신과 연결됩니다.
      </>
    ),
    link: '/docs/intro#brand-philosophy',
  },
  {
    title: 'Sustain',
    Icon: Activity,
    description: (
      <>
        일회성 위로를 넘어 데이터 기반의 지속적인 관리와 성장 경험을 제공합니다.
      </>
    ),
    link: '/docs/intro#brand-philosophy',
  },
  {
    title: 'Blossom',
    Icon: Flower2,
    description: (
      <>
        내면의 고민을 해결하고 리더로서 밝게 꽃피우는 성장을 돕습니다.
      </>
    ),
    link: '/docs/intro#brand-philosophy',
  },
];

function Feature({title, Icon, description, link}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <Link to={link} className={styles.featureLink}>
        <div className="text--center">
          <Icon className={styles.featureIcon} size={80} />
        </div>
        <div className="text--center padding-horiz--md">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
