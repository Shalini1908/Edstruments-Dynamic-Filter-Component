export interface Employee {
  id: number;
  name: string;
  email: string;
  age: number;
  department: string;
  salary: number;
  skills: string[];
  isActive: boolean;
  joiningDate: string;
  projects: number;
  lastReview: string;
  performanceRating: number;

  address: {
    city: string;
    state: string;
    country: string;
  };
}
