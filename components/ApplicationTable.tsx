import React from 'react';
import { Table, TableRow, TableCell } from './ui/Table';
import { StatusBadge } from './StatusBadge';
import { Button } from './ui/Button';
import { Application } from '@/types';

interface ApplicationTableProps {
  applications: Application[];
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
  onView: (app: Application) => void;
}

export const ApplicationTable: React.FC<ApplicationTableProps> = ({ 
  applications, 
  onEdit, 
  onDelete,
  onView
}) => {
  const headers = [
    'Name', 
    'Email', 
    'Program Interest', 
    'Experience', 
    'Status', 
    'AI Score', 
    'Priority',
    'Actions'
  ];

  if (applications.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>
        No applications found. Add your first application to get started.
      </div>
    );
  }

  return (
    <Table headers={headers}>
      {applications.map((app) => (
        <TableRow key={app.id} onClick={() => onView(app)}>
          <TableCell>{app.name}</TableCell>
          <TableCell>{app.email}</TableCell>
          <TableCell>{app.programInterest}</TableCell>
          <TableCell>{app.experienceLevel}</TableCell>
          <TableCell>
            <StatusBadge status={app.status} />
          </TableCell>
          <TableCell>
            <span style={{ 
              fontWeight: 'bold', 
              color: app.leadScore > 70 ? 'var(--success)' : app.leadScore > 40 ? 'var(--warning)' : 'var(--error)' 
            }}>
              {app.leadScore}
            </span>
          </TableCell>
          <TableCell>
            <StatusBadge priority={app.priorityTag} />
          </TableCell>
          <TableCell>
            <div style={{ display: 'flex', gap: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
              <Button size="sm" variant="outline" onClick={() => onEdit(app)}>
                Edit
              </Button>
              <Button size="sm" variant="danger" onClick={() => onDelete(app.id)}>
                Delete
              </Button>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
};
