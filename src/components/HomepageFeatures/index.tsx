import type { ReactNode } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

type FeatureItem = {
  title: string;
  image: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: "Sea Kayaking",
    image: "/img/sea-kayaking.jpg",
    description: <>xxx</>,
  },
  {
    title: "Rivers",
    image: "/img/kayaking-group.jpg",
    description: <>xxx</>,
  },
  {
    title: "Paddleboarding",
    image: "/img/paddleboarding.jpg",
    description: <>xxx</>,
  },
];

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map(({ title, image, description }, index) => (
            <div key={index} className={clsx("col col--4")}>
              <div className="text--center">
                <img src={image} className={styles.featureSvg} role="img" />
              </div>
              <div className="text--center padding-horiz--md">
                <Heading as="h3">{title}</Heading>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
