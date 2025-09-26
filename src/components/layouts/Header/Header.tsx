import Image from "next/image";
import Dropdown from "@/components/ui/Dropdown/Dropdown";
import styles from "./Header.module.scss";

export default function Header() {
    return <div className={styles.header}>
        <Dropdown items={["Item 1", "Item 2", "Item 3"]}>
            <Image src="/images/setting.svg" alt="setting" width={25} height={25} />
        </Dropdown>
    </div>;
}