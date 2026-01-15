import React from 'react';
import styles from './MainLayout.module.scss';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className={styles.container}>
              <div className={styles.bgLeft} />
              <div className={styles.bgRight} />

            <main>
                {children}
            </main>
        </div>
    );
};

export default MainLayout;
