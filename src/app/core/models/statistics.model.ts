export interface Statistics {
  totalStudents: number;
  totalTeachers: number;
  totalDepartments: number;
  totalPrograms: number;
  totalCourseUnits: number;
  activeSemester: string;
  enrollmentTrend: {
    year: string;
    count: number;
  }[];
  successRateByDepartment: {
    departmentId: string;
    departmentName: string;
    successRate: number;
  }[];
  recentUsers: any[];
  recentActivities: any[];
}

