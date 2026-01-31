'use client';

import React, { useState, useEffect } from 'react';
import { Application, ApplicationFormData } from '@/types';
import { calculateLeadScore } from '@/lib/ai-lead-scoring';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ApplicationTable } from '@/components/ApplicationTable';
import { ApplicationForm } from '@/components/ApplicationForm';
import { StatusBadge } from '@/components/StatusBadge';
import styles from './page.module.css';

const STORAGE_KEY = 'iron_lady_applications';

export default function Dashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [viewingApp, setViewingApp] = useState<Application | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setApplications(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse applications', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when applications change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    }
  }, [applications, isLoaded]);

  const handleCreateOrUpdate = (formData: ApplicationFormData) => {
    const { score, priority } = calculateLeadScore(formData);
    const now = new Date().toISOString();

    if (editingApp) {
      setApplications(prev => prev.map(app => 
        app.id === editingApp.id 
          ? { 
              ...app, 
              ...formData, 
              leadScore: score, 
              priorityTag: priority, 
              updatedAt: now 
            } 
          : app
      ));
    } else {
      const newApp: Application = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        leadScore: score,
        priorityTag: priority,
        createdAt: now,
        updatedAt: now,
      };
      setApplications(prev => [newApp, ...prev]);
    }
    
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this application?')) {
      setApplications(prev => prev.filter(app => app.id !== id));
    }
  };

  const openAddForm = () => {
    setEditingApp(null);
    setIsFormOpen(true);
  };

  const openEditForm = (app: Application) => {
    setEditingApp(app);
    setIsFormOpen(true);
  };

  const closeModal = () => {
    setIsFormOpen(false);
    setEditingApp(null);
    setViewingApp(null);
  };

  if (!isLoaded) return null;

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Iron Lady</h1>
          <p className={styles.subtitle}>Internal Enrollment Manager</p>
        </div>
        <Button onClick={openAddForm} size="lg">
          Add Application
        </Button>
      </header>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <p className={styles.statLabel}>Total Applications</p>
          <p className={styles.statValue}>{applications.length}</p>
        </Card>
        <Card className={styles.statCard}>
          <p className={styles.statLabel}>Enrolled</p>
          <p className={styles.statValue}>{applications.filter(a => a.status === 'Enrolled').length}</p>
        </Card>
        <Card className={styles.statCard}>
          <p className={styles.statLabel}>High Potential</p>
          <p className={styles.statValue}>{applications.filter(a => a.priorityTag === 'High Potential').length}</p>
        </Card>
      </div>

      <Card title="Applications" description="Manage learner submissions and AI-prioritized leads.">
        <ApplicationTable 
          applications={applications} 
          onEdit={openEditForm} 
          onDelete={handleDelete}
          onView={setViewingApp}
        />
      </Card>

      {/* Modal Overlay for Form */}
      {(isFormOpen || viewingApp) && (
        <div className={styles.overlay} onClick={closeModal}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>{isFormOpen ? (editingApp ? 'Edit Application' : 'New Application') : 'Application Details'}</h2>
              <button className={styles.closeBtn} onClick={closeModal}>&times;</button>
            </div>
            
            <div className={styles.modalContent}>
              {isFormOpen ? (
                <ApplicationForm 
                  initialData={editingApp} 
                  onSubmit={handleCreateOrUpdate} 
                  onCancel={closeModal} 
                />
              ) : viewingApp ? (
                <div className={styles.details}>
                  <div className={styles.detailSection}>
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Full Name</span>
                      <p>{viewingApp.name}</p>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Email Address</span>
                      <p>{viewingApp.email}</p>
                    </div>
                  </div>
                  
                  <div className={styles.detailSection}>
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Program Interest</span>
                      <p>{viewingApp.programInterest}</p>
                    </div>
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Experience Level</span>
                      <p>{viewingApp.experienceLevel}</p>
                    </div>
                  </div>

                  <div className={styles.detailItem}>
                    <span className={styles.label}>Primary Goal</span>
                    <p className={styles.goalText}>{viewingApp.primaryGoal}</p>
                  </div>

                  <div className={styles.aiResult}>
                    <h3 className={styles.aiResultTitle}>AI Perspective</h3>
                    <div className={styles.aiBadgeGrid}>
                      <div className={styles.aiBadgeItem}>
                        <span className={styles.label}>Lead Score</span>
                        <p className={styles.scoreValue}>{viewingApp.leadScore}/100</p>
                      </div>
                      <div className={styles.aiBadgeItem}>
                        <span className={styles.label}>Priority Tag</span>
                        <StatusBadge priority={viewingApp.priorityTag} />
                      </div>
                      <div className={styles.aiBadgeItem}>
                        <span className={styles.label}>Current Status</span>
                        <StatusBadge status={viewingApp.status} />
                      </div>
                    </div>
                  </div>

                  <div className={styles.modalFooter}>
                    <Button variant="outline" onClick={() => { setViewingApp(null); openEditForm(viewingApp!); }}>
                      Edit Application
                    </Button>
                    <Button onClick={closeModal}>Close</Button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
