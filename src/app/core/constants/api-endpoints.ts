export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: 'auth/login',
    LOGOUT: 'auth/logout',
    REFRESH: 'auth/refresh',
    FORGOT_PASSWORD: 'auth/forgot-password',
    RESET_PASSWORD: 'auth/reset-password',
    ME: 'auth/me'
  },
  // Users
  USERS: {
    LIST: 'users',
    DETAIL: (id: string) => `users/${id}`,
    CREATE: 'users',
    UPDATE: (id: string) => `users/${id}`,
    DELETE: (id: string) => `users/${id}`,
    ACTIVATE: (id: string) => `users/${id}/activate`,
    DEACTIVATE: (id: string) => `users/${id}/deactivate`
  },
  // Students
  STUDENTS: {
    LIST: 'students',
    DETAIL: (id: string) => `students/${id}`,
    CREATE: 'students',
    UPDATE: (id: string) => `students/${id}`,
    GRADES: (id: string) => `students/${id}/grades`
  },
  // Teachers
  TEACHERS: {
    LIST: 'teachers',
    DETAIL: (id: string) => `teachers/${id}`,
    CREATE: 'teachers',
    UPDATE: (id: string) => `teachers/${id}`,
    ASSIGNMENTS: (id: string) => `teachers/${id}/assignments`
  },
  // Departments
  DEPARTMENTS: {
    LIST: 'departments',
    DETAIL: (id: string) => `departments/${id}`,
    CREATE: 'departments',
    UPDATE: (id: string) => `departments/${id}`,
    DELETE: (id: string) => `departments/${id}`
  },
  // Programs
  PROGRAMS: {
    LIST: 'programs',
    DETAIL: (id: string) => `programs/${id}`,
    CREATE: 'programs',
    UPDATE: (id: string) => `programs/${id}`,
    DELETE: (id: string) => `programs/${id}`
  },
  // Levels
  LEVELS: {
    LIST: 'levels',
    DETAIL: (id: string) => `levels/${id}`,
    CREATE: 'levels',
    UPDATE: (id: string) => `levels/${id}`
  },
  // Course Units
  COURSE_UNITS: {
    LIST: 'course-units',
    DETAIL: (id: string) => `course-units/${id}`,
    CREATE: 'course-units',
    UPDATE: (id: string) => `course-units/${id}`,
    STATISTICS: (id: string) => `course-units/${id}/statistics`
  },
  // Academic Years
  ACADEMIC_YEARS: {
    LIST: 'academic-years',
    DETAIL: (id: string) => `academic-years/${id}`,
    CREATE: 'academic-years',
    UPDATE: (id: string) => `academic-years/${id}`
  },
  // Semesters
  SEMESTERS: {
    LIST: 'semesters',
    DETAIL: (id: string) => `semesters/${id}`,
    CREATE: 'semesters',
    UPDATE: (id: string) => `semesters/${id}`
  },
  // Grades
  GRADES: {
    LIST: 'grades',
    DETAIL: (id: string) => `grades/${id}`,
    CREATE: 'grades',
    UPDATE: (id: string) => `grades/${id}`,
    BULK_CREATE: 'grades/bulk',
    IMPORT: 'grades/import',
    VALIDATE: (id: string) => `grades/${id}/validate`,
    REJECT: (id: string) => `grades/${id}/reject`,
    HISTORY: (id: string) => `grades/${id}/history`
  },
  // Results
  RESULTS: {
    LIST: 'results',
    DETAIL: (id: string) => `results/${id}`,
    CALCULATE: 'results/calculate',
    VALIDATE: (id: string) => `results/${id}/validate`
  },
  // Transcripts
  TRANSCRIPTS: {
    LIST: 'transcripts',
    DETAIL: (id: string) => `transcripts/${id}`,
    GENERATE: 'transcripts/generate',
    DOWNLOAD: (id: string) => `transcripts/${id}/download`
  },
  // Requests
  REQUESTS: {
    LIST: 'requests',
    DETAIL: (id: string) => `requests/${id}`,
    CREATE: 'requests',
    UPDATE: (id: string) => `requests/${id}`,
    ASSIGN: (id: string) => `requests/${id}/assign`,
    APPROVE: (id: string) => `requests/${id}/approve`,
    REJECT: (id: string) => `requests/${id}/reject`
  },
  // Notifications
  NOTIFICATIONS: {
    LIST: 'notifications',
    MARK_READ: (id: string) => `notifications/${id}/read`,
    MARK_ALL_READ: 'notifications/read-all',
    UNREAD_COUNT: 'notifications/unread-count'
  },
  // Statistics
  STATISTICS: {
    DASHBOARD: 'statistics/dashboard',
    SUCCESS_RATE: 'statistics/success-rate',
    ENROLLMENT_TREND: 'statistics/enrollment-trend'
  }
};

