// src/data/mockData.js
export const mockData = {
  users: [
    { id: 1, email: 'admin@volunteer.com', password: 'password123', name: 'Admin User', role: 'Admin', phone: '+1-555-0101', joinDate: '2023-01-15', tasksCompleted: 0, skills: [], avatar: null, status: 'Active', lastLogin: '2025-09-20' },
    { id: 2, email: 'john.doe@volunteer.com', password: 'password123', name: 'John Doe', role: 'Volunteer', phone: '+1-555-0102', joinDate: '2023-02-20', tasksCompleted: 7, skills: ['Community Service', 'Teaching'], avatar: null, status: 'Active', lastLogin: '2025-09-19' },
    { id: 3, email: 'jane.smith@volunteer.com', password: 'password123', name: 'Jane Smith', role: 'Coordinator', phone: '+1-555-0103', joinDate: '2023-03-10', tasksCompleted: 3, skills: ['Project Management', 'Event Planning'], avatar: null, status: 'Active', lastLogin: '2025-09-20' }
  ],
  tasks: [
    { id: 1, title: 'Community Garden Cleanup', description: 'Help clean and maintain the community garden area', status: 'Open', priority: 'Medium', dueDate: '2025-12-30', assignedTo: null, createdDate: '2025-09-15', category: 'Environment', estimatedHours: 4, location: 'Main Street Community Garden' },
    { id: 2, title: 'Food Bank Sorting', description: 'Sort and organize donations at the local food bank', status: 'In Progress', priority: 'High', dueDate: '2025-09-25', assignedTo: 2, createdDate: '2025-09-10', category: 'Community Service', estimatedHours: 3, location: 'Downtown Food Bank' },
    { id: 3, title: 'Senior Center Visit', description: 'Visit and spend time with seniors at the community center', status: 'Completed', priority: 'Low', dueDate: '2025-09-20', assignedTo: 2, createdDate: '2025-09-05', category: 'Social', estimatedHours: 2 }
  ],
  events: [
    { id: 1, title: 'Annual Volunteer Appreciation Gala', description: 'Celebrate our volunteers with dinner and awards ceremony', date: '2025-12-15', time: '18:00', endTime: '22:00', location: 'Grand Hotel Ballroom', maxAttendees: 200, registeredAttendees: 45, organizer: 1, status: 'Open', category: 'Social', requiresRegistration: true, cost: 0 },
    { id: 2, title: 'Volunteer Orientation Workshop', description: 'Introduction workshop for new volunteers', date: '2025-10-05', time: '10:00', endTime: '14:00', location: 'Community Center Room A', maxAttendees: 25, registeredAttendees: 18, organizer: 3, status: 'Open', category: 'Training', requiresRegistration: true }
  ],
  messages: [
    { id: 1, from: 1, to: 2, subject: 'Task Assignment Update', content: 'Great work on the food bank sorting task! Keep up the excellent work.', timestamp: '2025-09-20T10:30:00Z', read: false, type: 'direct' }
  ],
  auditLog: [
    { id: 1, action: 'John Doe completed Senior Center Visit', timestamp: '2025-09-20T14:30:00Z', user: 'John Doe', type: 'task_completion' },
    { id: 2, action: 'Jane Smith assigned to Literacy Program Support', timestamp: '2025-09-19T10:15:00Z', user: 'Jane Smith', type: 'task_assignment' }
  ]
};