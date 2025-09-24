export interface User {
  id?: number;
  username: string;
  email: string;
  'job-role': 'tech' | 'id' | 'gd' | 'qa' | string;
}
