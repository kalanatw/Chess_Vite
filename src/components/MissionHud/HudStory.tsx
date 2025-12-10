import styles from './HudStory.module.scss';

interface HudStoryProps {
  title: string;
  description: string;
  isCompact?: boolean;
}

export default function HudStory({ title, description, isCompact }: HudStoryProps) {
  if (isCompact) return null;

  return (
    <div className={styles.hudStory}>
      <div className={styles.title}>{title}</div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}
