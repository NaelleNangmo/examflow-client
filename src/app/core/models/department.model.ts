export interface Department {
  id: string;
  code: string;
  name: string;
  description?: string;
  headId?: string;
  headName?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

