import { _mock } from './_mock';

// ----------------------------------------------------------------------

export const KANBAN_COLUMNS = [
  { id: 'column-1', name: 'Ingested' },
  { id: 'column-2', name: 'AI Processing' },
  { id: 'column-3', name: 'Flagged' },
  { id: 'column-4', name: 'Verified' },
];

export const KANBAN_TASKS = {
  'column-1': [
    { id: 'task-1', name: 'Receipt #1023 - Uber', status: 'low', priority: 'low', labels: ['Receipt'] },
    { id: 'task-2', name: 'Receipt #1024 - Amazon', status: 'medium', priority: 'medium', labels: ['Receipt'] },
  ],
  'column-2': [
    { id: 'task-3', name: 'Receipt #1025 - Starbucks', status: 'high', priority: 'high', labels: ['Processing'] },
  ],
  'column-3': [
    { id: 'task-4', name: 'Receipt #1020 - Unknown Vendor', status: 'critical', priority: 'critical', labels: ['Audit'] },
  ],
  'column-4': [
    { id: 'task-5', name: 'Receipt #1001 - Apple Store', status: 'low', priority: 'low', labels: ['Verified'] },
  ],
};

export const _board = {
  columns: KANBAN_COLUMNS,
  tasks: KANBAN_TASKS,
};
