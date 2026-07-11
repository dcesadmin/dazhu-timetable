const CONFIG = {
  SEMESTERS: {
    '114學年度第一學期': {
      csv: './timetable_114-1.csv',
      homerooms: './homerooms_114-1.json'
    }
  },
  DEFAULT_SEMESTER: '114學年度第一學期',
  USERNAME: 'teacher',
  PASSWORD: '114',
  SCHOOL_NAME: '桃園市立大竹國民小學',
  SCHOOL_SUBTITLE: '班級與教師課表查詢系統',
  PERIOD_TIMES: [
    null,
    { start: '08:40', end: '09:20' },
    { start: '09:30', end: '10:10' },
    { start: '10:25', end: '11:05' },
    { start: '11:15', end: '11:55' },
    { start: '13:05', end: '13:45' },
    { start: '13:55', end: '14:35' },
    { start: '14:50', end: '15:30' },
    { start: '15:40', end: '16:10' }
  ]
};
