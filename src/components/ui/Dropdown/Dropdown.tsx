'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button/Button';
import styles from "./Dropdown.module.scss";

type DropdownProps = {
    children: React.ReactNode;
    items: string[];
}

export default function Dropdown({ children, items }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    return <div className={styles.dropdown}>
        <Button onClick={() => setIsOpen(!isOpen)} type="icon">{children}</Button>
        {isOpen && (
            <div className={styles.dropdownMenu}>
                <ul>
                    {items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        )}
    </div>;
}