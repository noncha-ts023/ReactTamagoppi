import React, { type ReactNode } from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
    children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className={styles.container}>
            <div className={styles.device}>
                <div className={styles.backgroundDecor} />
                <div className={styles.screen}>
                    {children}
                </div>
            </div>
        </div>
    );
};
