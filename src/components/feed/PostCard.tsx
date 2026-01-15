import React from 'react';
import { Heart, MessageSquare } from 'lucide-react';
import classNames from 'classnames';
import type { Post } from './mockData';
import styles from './PostCard.module.scss';

interface PostCardProps {
    post: Post;
    viewMode: 'grid' | 'list';
}

const PostCard: React.FC<PostCardProps> = ({ post, viewMode }) => {
    return (
        <div className={styles.cardWrap}>
            <div className={classNames(styles.card, styles[viewMode])}>
                <div className={styles.imageContainer}>
                    <img src={post.imageUrl} alt="post" className={styles.image} />
                </div>

                <div className={styles.details}>


                    {viewMode === 'list' ? (
                        <div className={styles.listContent}>
                            <div className={styles.col}>
                                <span className={styles.label}>Today</span>
                                <div className={styles.stats}>
                                    <span className={styles.stat}><Heart size={14} fill="black" /> {post.likes1}</span>
                                    <span className={styles.stat}><MessageSquare size={14} fill="black" /> {post.comments1}</span>
                                </div>
                            </div>

                            <div className={styles.col}>
                                <span className={styles.dateLabel}>{post.date}</span>
                                <div className={styles.stats}>
                                    <span className={styles.stat}><Heart size={14} fill="black" /> {post.likes2}</span>
                                    <span className={styles.stat}><MessageSquare size={14} fill="black" /> {post.comments2}</span>
                                </div>
                            </div>

                            <div className={styles.colRight}>
                                <span className={styles.uploadLabel}>Image upload</span>
                                <span className={styles.uploadDate}>{post.uploadDate}</span>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.gridContent}>

                            <div className={styles.gridRow}>
                                <div className={styles.gridCol}>
                                    <span className={styles.label}>Today</span>
                                    <div className={styles.stats}>
                                        <span className={styles.stat}><Heart size={12} fill="black" /> {post.likes1}</span>
                                    </div>
                                    <div className={styles.stats}>
                                        <span className={styles.stat}><MessageSquare size={12} fill="black" /> {post.comments1}</span>
                                    </div>
                                    <div className={styles.stats} style={{ marginTop: 8 }}>
                                        <span className={styles.uploadLabelSmall}>Image upload</span>
                                    </div>
                                </div>

                                <div className={styles.gridCol}>
                                    <span className={styles.dateLabel}>9-08-2016</span>
                                    <div className={styles.stats}>
                                        <span className={styles.stat}><Heart size={12} fill="black" /> {post.likes2}</span>
                                    </div>
                                    <div className={styles.stats}>
                                        <span className={styles.stat}><MessageSquare size={12} fill="black" /> {post.comments2}</span>
                                    </div>
                                    <div className={styles.stats} style={{ marginTop: 8 }}>
                                        <span className={styles.uploadDateSmall}>{post.uploadDate}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PostCard;
