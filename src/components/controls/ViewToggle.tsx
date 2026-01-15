import React from 'react';
import classNames from 'classnames';
import { LayoutGrid, List } from 'lucide-react';
import styles from './ViewToggle.module.scss';

interface ViewToggleProps {
    viewMode: 'grid' | 'list';
    onToggle: (mode: 'grid' | 'list') => void;
}

const ViewToggle: React.FC<ViewToggleProps> = ({ viewMode, onToggle }) => {
    return (
        <div className={styles.container}>
            <button
                className={classNames(styles.btn, { [styles.active]: viewMode === 'grid' })}
                onClick={() => onToggle('grid')}
                aria-label="Grid view"
            >
                <LayoutGrid size={24} />
            </button>
            <button
                className={classNames(styles.btn, { [styles.active]: viewMode === 'list' })}
                onClick={() => onToggle('list')}
                aria-label="List view"
            >
                <List size={24} />
            </button>
        </div>
    );
};

export default ViewToggle;
