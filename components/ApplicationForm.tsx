import React, { useState, useEffect } from 'react';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { Application, ApplicationFormData, ProgramInterest, ExperienceLevel, ApplicationStatus } from '@/types';

interface ApplicationFormProps {
  initialData?: Application | null;
  onSubmit: (data: ApplicationFormData) => void;
  onCancel: () => void;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ 
  initialData, 
  onSubmit, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: '',
    email: '',
    programInterest: 'Leadership',
    experienceLevel: 'Early Career',
    primaryGoal: '',
    status: 'New',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationFormData, string>>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        email: initialData.email,
        programInterest: initialData.programInterest,
        experienceLevel: initialData.experienceLevel,
        primaryGoal: initialData.primaryGoal,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name as keyof ApplicationFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ApplicationFormData, string>> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.primaryGoal) newErrors.primaryGoal = 'Primary goal is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Input
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Enter learner name"
        required
      />
      
      <Input
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="learner@example.com"
        required
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <Select
          label="Program Interest"
          name="programInterest"
          value={formData.programInterest}
          onChange={handleChange}
          options={[
            { label: 'Leadership', value: 'Leadership' },
            { label: 'Entrepreneurship', value: 'Entrepreneurship' },
            { label: 'Career Growth', value: 'Career Growth' },
          ]}
        />

        <Select
          label="Experience Level"
          name="experienceLevel"
          value={formData.experienceLevel}
          onChange={handleChange}
          options={[
            { label: 'Student', value: 'Student' },
            { label: 'Early Career', value: 'Early Career' },
            { label: 'Mid Career', value: 'Mid Career' },
            { label: 'Senior', value: 'Senior' },
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--muted)' }}>Primary Goal</label>
        <textarea
          name="primaryGoal"
          value={formData.primaryGoal}
          onChange={handleChange}
          placeholder="What does the learner want to achieve?"
          style={{
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius)',
            border: `1px solid ${errors.primaryGoal ? 'var(--error)' : 'var(--border)'}`,
            minHeight: '100px',
            fontFamily: 'inherit',
            fontSize: '1rem'
          }}
        />
        {errors.primaryGoal && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{errors.primaryGoal}</span>}
      </div>

      {initialData && (
        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={[
            { label: 'New', value: 'New' },
            { label: 'Contacted', value: 'Contacted' },
            { label: 'Enrolled', value: 'Enrolled' },
            { label: 'Rejected', value: 'Rejected' },
          ]}
        />
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {initialData ? 'Update Application' : 'Add Application'}
        </Button>
      </div>
    </form>
  );
};
