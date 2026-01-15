import React, { useState } from 'react';
import ViewToggle from '../controls/ViewToggle';
import PostCard from './PostCard';
import { MOCK_POSTS } from './mockData';
import styles from './Feed.module.scss';
import classNames from 'classnames';

interface FeedProps {
    startDate: Date | null;
    endDate: Date | null;
}

const Feed: React.FC<FeedProps> = ({ startDate, endDate }) => {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [items, setItems] = useState(MOCK_POSTS);

    const handleLoadMore = () => {

        const lastRandom =
            items.reduce((max, p) => {
                const m = p.imageUrl.match(/random=(\d+)/);
                const n = m ? Number(m[1]) : 0;
                return Math.max(max, n);
            }, 0) || 0;

        const newPosts = MOCK_POSTS.map((p, idx) => {
            const next = lastRandom + idx + 1;
            return {
                ...p,
                id: `${p.id}-${Date.now()}-${idx}`,
                imageUrl: `https://picsum.photos/800/800?random=${next}`,
            };
        });

        setItems([...items, ...newPosts]);
    };


    const filteredItems = items.filter(post => {
        if (!startDate && !endDate) return true;

        const postDate = new Date(post.date);

        postDate.setHours(0, 0, 0, 0);

        if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            if (postDate < start) return false;
        }

        if (endDate) {
            const end = new Date(endDate);
            end.setHours(0, 0, 0, 0);
            if (postDate > end) return false;
        }

        return true;
    });

    return (
        <div className={styles.feedContainer}>
            <ViewToggle viewMode={viewMode} onToggle={setViewMode} />

            <div className={classNames(styles.content, styles[viewMode])}>
                {filteredItems.map(post => (
                    <PostCard key={post.id} post={post} viewMode={viewMode} />
                ))}
            </div>

            <div className={styles.loadMoreContainer}>
                <button className={styles.loadMoreBtn} onClick={handleLoadMore}>
                    LOAD MORE
                </button>
            </div>
        </div>
    );
};

export default Feed;
