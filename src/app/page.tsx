import Image from "next/image";
import styles from "./page.module.scss";
import { images } from "@/constants/menus";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.images}>
        {images.map((image) => (
          <div key={image.name} className={styles.imageWrapper}>
            <Image 
              src={image.path} 
              alt={image.name} 
              fill={true}
              priority={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
