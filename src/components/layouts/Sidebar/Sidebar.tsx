'use client';

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Sidebar.module.scss";
import { menus } from "@/constants/menus";

export default function Sidebar() {
    const pathname = usePathname();
    return <aside className={styles.sidebar}>
        <ul>
            {menus.map((menu) => (
                <li key={menu.path}>
                    <Link href={menu.path} className={pathname === menu.path ? styles.active : ""}>{menu.name}</Link>
                </li>
            ))}
        </ul>
    </aside>;
}