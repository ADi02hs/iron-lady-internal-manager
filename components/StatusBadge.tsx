import React from 'react';
import styles from './StatusBadge.module.css';
import { ApplicationStatus, PriorityTag } from '@/types';

interface StatusBadgeProps {
  status?: ApplicationStatus;
  priority?: PriorityTag;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, priority }) => {
  const value = status || priority;
  if (!value) return null;

  const typeClass = status ? status.toLowerCase().replace(' ', '-') : priority?.toLowerCase().replace(' ', '-');
  
  return (
    <span className={`${styles.badge} ${styles[typeClass || '']}`}>
      {value}
    </span>
  );
};
