:root {
  --admin-bg: #f8fafc;
  --admin-surface: #ffffff;
  --admin-surface-subtle: #f1f5f9;
  --admin-border: #e2e8f0;
  --admin-border-strong: #cbd5e1;

  --admin-text: #0f172a;
  --admin-text-muted: #475569;
  --admin-text-soft: #64748b;

  --admin-primary: #0f172a;
  --admin-primary-hover: #1e293b;
  --admin-primary-text: #ffffff;

  --admin-success-bg: #f0fdf4;
  --admin-success-border: #86efac;
  --admin-success-text: #15803d;

  --admin-danger-bg: #fef2f2;
  --admin-danger-border: #fca5a5;
  --admin-danger-text: #b91c1c;

  --admin-info-bg: #eff6ff;
  --admin-info-border: #93c5fd;
  --admin-info-text: #1d4ed8;

  --admin-radius-sm: 6px;
  --admin-radius-md: 8px;
  --admin-radius-lg: 12px;

  --admin-space-xs: 0.375rem;
  --admin-space-sm: 0.5rem;
  --admin-space-md: 0.75rem;
  --admin-space-lg: 1rem;
  --admin-space-xl: 1.5rem;

  --admin-font: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.admin-shell {
  max-width: 1080px;
  margin: 2rem auto;
  padding: 0 var(--admin-space-lg);
  font-family: var(--admin-font);
  color: var(--admin-text);
}

/* Header */
.admin-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--admin-space-lg);
  padding-bottom: var(--admin-space-lg);
  border-bottom: 1px solid var(--admin-border);
}

.admin-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.admin-meta {
  margin: var(--admin-space-xs) 0 0;
  font-size: 0.875rem;
  color: var(--admin-text-muted);
}

/* Tabs */
.admin-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--admin-space-sm);
  margin-top: var(--admin-space-lg);
}

.admin-tab {
  padding: 0.55rem 1rem;
  border-radius: var(--admin-radius-md);
  border: 1px solid var(--admin-border-strong);
  background: var(--admin-surface-subtle);
  color: var(--admin-text);
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.admin-tab:hover {
  border-color: var(--admin-primary);
}

.admin-tab--active {
  background: var(--admin-primary);
  border-color: var(--admin-primary);
  color: var(--admin-primary-text);
}

/* Cards & Sections */
.admin-card {
  margin-top: var(--admin-space-lg);
  padding: var(--admin-space-lg);
  border: 1px solid var(--admin-border);
  border-radius: var(--admin-radius-lg);
  background: var(--admin-surface);
}

.admin-card--subtle {
  background: var(--admin-surface-subtle);
}

.admin-section-title {
  margin: var(--admin-space-xl) 0 var(--admin-space-md);
  font-size: 1.15rem;
  font-weight: 600;
}

/* Forms */
.admin-form {
  display: grid;
  gap: var(--admin-space-md);
  max-width: 680px;
}

.admin-form-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--admin-space-md);
  align-items: center;
}

.admin-field {
  display: grid;
  gap: var(--admin-space-xs);
}

.admin-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--admin-text-muted);
}

.admin-input,
.admin-select,
.admin-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.6rem 0.75rem;
  border-radius: var(--admin-radius-md);
  border: 1px solid var(--admin-border-strong);
  background: var(--admin-surface);
  color: var(--admin-text);
  font-family: inherit;
  font-size: 0.925rem;
}

.admin-select {
  width: auto;
  min-width: 150px;
}

.admin-input:focus,
.admin-select:focus,
.admin-textarea:focus {
  outline: 2px solid var(--admin-primary);
  outline-offset: 1px;
}

/* Buttons */
.admin-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--admin-space-xs);
  padding: 0.5rem 0.9rem;
  border-radius: var(--admin-radius-md);
  border: 1px solid var(--admin-border-strong);
  background: var(--admin-surface);
  color: var(--admin-text);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

.admin-btn:hover:not(:disabled) {
  background: var(--admin-surface-subtle);
}

.admin-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.admin-btn--primary {
  background: var(--admin-primary);
  border-color: var(--admin-primary);
  color: var(--admin-primary-text);
}

.admin-btn--primary:hover:not(:disabled) {
  background: var(--admin-primary-hover);
}

.admin-btn--success {
  background: var(--admin-success-bg);
  border-color: var(--admin-success-border);
  color: var(--admin-success-text);
}

.admin-btn--danger {
  background: var(--admin-danger-bg);
  border-color: var(--admin-danger-border);
  color: var(--admin-danger-text);
}

/* Table */
.admin-table-wrap {
  margin-top: var(--admin-space-md);
  overflow-x: auto;
  border: 1px solid var(--admin-border);
  border-radius: var(--admin-radius-lg);
  background: var(--admin-surface);
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.admin-table th,
.admin-table td {
  padding: 0.75rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid var(--admin-border);
  vertical-align: middle;
}

.admin-table th {
  background: var(--admin-surface-subtle);
  color: var(--admin-text-muted);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.admin-table tr:last-child td {
  border-bottom: none;
}

.admin-row--archived {
  opacity: 0.65;
}

.admin-thumb {
  width: 64px;
  height: 44px;
  object-fit: cover;
  border-radius: var(--admin-radius-sm);
  border: 1px solid var(--admin-border);
  display: block;
}

.admin-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--admin-space-xs);
  align-items: center;
}

/* Badges & Alerts */
.admin-badge {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}

.admin-badge--published {
  background: var(--admin-success-bg);
  color: var(--admin-success-text);
  border: 1px solid var(--admin-success-border);
}

.admin-badge--draft {
  background: var(--admin-surface-subtle);
  color: var(--admin-text-muted);
  border: 1px solid var(--admin-border-strong);
}

.admin-badge--archived {
  background: var(--admin-danger-bg);
  color: var(--admin-danger-text);
  border: 1px solid var(--admin-danger-border);
}

.admin-alert {
  margin: var(--admin-space-xs) 0 0;
  font-size: 0.875rem;
  font-weight: 500;
}

.admin-alert--error {
  color: var(--admin-danger-text);
}

.admin-alert--success {
  color: var(--admin-success-text);
}

.admin-alert--info {
  color: var(--admin-info-text);
}

.admin-empty {
  color: var(--admin-text-soft);
  margin-top: var(--admin-space-lg);
}