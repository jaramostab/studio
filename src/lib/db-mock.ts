import { Employee } from './types';

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'EMP-001',
    name: 'Sarah Jenkins',
    department: 'Engineering',
    role: 'Senior Developer',
    avatarUrl: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: 'EMP-002',
    name: 'Michael Chen',
    department: 'Design',
    role: 'Lead UX Designer',
    avatarUrl: 'https://picsum.photos/seed/michael/100/100'
  },
  {
    id: 'EMP-003',
    name: 'Elena Rodriguez',
    department: 'Management',
    role: 'Operations Director',
    avatarUrl: 'https://picsum.photos/seed/elena/100/100'
  },
  {
    id: 'EMP-004',
    name: 'David Kim',
    department: 'Engineering',
    role: 'Security Architect',
    avatarUrl: 'https://picsum.photos/seed/david/100/100'
  },
  {
    id: 'EMP-005',
    name: 'Aisha Patel',
    department: 'HR',
    role: 'Human Resources Manager',
    avatarUrl: 'https://picsum.photos/seed/aisha/100/100'
  }
];

export async function getEmployeeById(id: string): Promise<Employee | undefined> {
  return MOCK_EMPLOYEES.find(e => e.id === id);
}

export async function searchEmployees(query: string): Promise<Employee[]> {
  const q = query.toLowerCase();
  return MOCK_EMPLOYEES.filter(e => 
    e.name.toLowerCase().includes(q) || 
    e.id.toLowerCase().includes(q)
  );
}