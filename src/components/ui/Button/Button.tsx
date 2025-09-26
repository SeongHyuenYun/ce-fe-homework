import styles from "./Button.module.scss";

type ButtonProps = {
    children?: React.ReactNode;
    onClick?: () => void;
    type?: "icon" | "default";
}

export default function Button({ children, onClick, type }: ButtonProps) {
    const buttonClass = type === "icon" ? styles.icon : styles.default;
    return <button onClick={onClick} className={`${styles.button} ${buttonClass}`}>{children}</button>;
}