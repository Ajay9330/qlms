import React, { useEffect, useState, useMemo } from 'react';
import { Users, BookOpen, UserCheck, AlertTriangle } from 'lucide-react';
import progressService from '../services/checklistService'; 
import OverallProgressChart from './OverAllProgessChart';
import StudentProgressChart from './StudentProgressChart';

// Utility function to process dashboard data
const processDashboardData = (allProgressData) => {
  if (!allProgressData || allProgressData.length === 0) {
    return { 
      students: [], 
      overallChartData: [], 
      stats: { 
        totalStudents: 0, 
        totalCourses: 0, 
        topCourseTitle: 'N/A', 
        studentsNeedingHelp: 0,
        atRiskStudentEmails: []
      }
    };
  }
  const students = allProgressData.map(p => ({ id: p.studentId, name: p.studentName || `Student #${p.studentId}` }));
  const courseMap = new Map();
  allProgressData.forEach(student => {
    student.courses.forEach(course => {
      if (!courseMap.has(course.courseId)) {
        courseMap.set(course.courseId, { courseTitle: course.courseTitle, totalPercentage: 0, studentCount: 0 });
      }
      const current = courseMap.get(course.courseId);
      current.totalPercentage += course.completionPercentage;
      current.studentCount += 1;
    });
  });
  const overallChartData = Array.from(courseMap.values()).map(course => ({ ...course, averageCompletion: course.totalPercentage / course.studentCount }));
  const topCourse = overallChartData.reduce((max, course) => (course.averageCompletion > (max.averageCompletion || 0) ? course : max), {});
  
  // Collect at-risk students (emails)
  const atRiskStudents = allProgressData.filter(student => {
    if (!student.courses.length) return false;
    const avg = student.courses.reduce((sum, c) => sum + c.completionPercentage, 0) / student.courses.length;
    return avg < 50;
  });
  const studentsNeedingHelp = atRiskStudents.length;
  // Use email or fallback to name/id if email missing
  const atRiskStudentEmails = atRiskStudents.map(s => s.studentEmail || s.studentName || `Student #${s.studentId}`);

  const stats = { 
    totalStudents: students.length, 
    totalCourses: overallChartData.length, 
    topCourseTitle: topCourse.courseTitle || 'N/A', 
    studentsNeedingHelp,
    atRiskStudentEmails
  };
  return { students, overallChartData, stats };
};

const TABS = [
  { key: 'overall', label: 'Overall Progress' },
  { key: 'student', label: 'Per-Student View' },
];

// Custom Tooltip component for scrollable email list
function CustomScrollableTooltip({ emails, count, children }) {
  const [show, setShow] = useState(false);

  if (count === 0) {
    return <span>{children}</span>;
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      tabIndex={0}
    >
      <span className="cursor-pointer">{children}</span>
      {show && (
        <div
          className="absolute z-50 left-1/2 -translate-x-1/2 mt-2 p-3 rounded shadow-lg bg-warning text-warning-content text-xs"
          style={{
            minWidth: 240,
            maxWidth: 320,
            maxHeight: 180,
            overflowY: 'auto',
            whiteSpace: 'normal'
          }}
        >
          <div className="font-semibold mb-2">At-Risk Emails:</div>
          <ul className="list-disc list-inside">
            {emails.map(email => (
              <li key={email}>{email}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const TeacherProgressDashboard = () => {
  const [view, setView] = useState('overall');
  const [allProgressData, setAllProgressData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await progressService.getTeacherDashboardData();
        setAllProgressData(data);
        setError(null);
      } catch (err) {
        setError(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const { students, overallChartData, stats } = useMemo(
    () => processDashboardData(allProgressData),
    [allProgressData]
  );

  const selectedStudentData = useMemo(() => {
    if (!selectedStudentId) return null;
    return allProgressData.find(p => p.studentId === parseInt(selectedStudentId));
  }, [selectedStudentId, allProgressData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-lg loading-spinner text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error mx-auto mt-10 max-w-xl shadow-lg">
        <div>
          <AlertTriangle />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-base-200 min-h-screen">
      <div className="container mx-auto">
        <article className="prose max-w-none">
          <h1 className="text-center !mb-2">Class Progress Dashboard</h1>
          <p className="text-lg text-center text-base-content/70 !mt-0">An overview of student and course performance.</p>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
          <div className="stat bg-base-100 rounded-lg shadow-md">
            <div className="stat-figure text-info"><Users /></div>
            <div className="stat-title">Total Students</div>
            <div className="stat-value">{stats.totalStudents}</div>
          </div>
          <div className="stat bg-base-100 rounded-lg shadow-md">
            <div className="stat-figure text-success"><BookOpen /></div>
            <div className="stat-title">Tracked Courses</div>
            <div className="stat-value">{stats.totalCourses}</div>
          </div>
          <div className="stat bg-base-100 rounded-lg shadow-md">
            <div className="stat-figure text-primary"><UserCheck /></div>
            <div className="stat-title">Top Course</div>
            <div className="stat-value truncate" title={stats.topCourseTitle}>{stats.topCourseTitle}</div>
          </div>
          <div className="stat bg-base-100 rounded-lg shadow-md">
            <div className="stat-figure text-warning"><AlertTriangle /></div>
            <div className="stat-title">Students At-Risk</div>
            <div className="stat-value">
              <CustomScrollableTooltip emails={stats.atRiskStudentEmails} count={stats.studentsNeedingHelp}>
                {stats.studentsNeedingHelp}
              </CustomScrollableTooltip>
            </div>
          </div>
        </div>

        {/* Menu Navigation */}
        <ul className="menu bg-base-300 lg:menu-horizontal rounded-box w-fit mb-6 mx-auto">
          {TABS.map(tab => (
            <li key={tab.key}>
              <a
                className={view === tab.key ? "menu-active" : ""}
                aria-current={view === tab.key ? "page" : undefined}
                onClick={() => setView(tab.key)}
                style={{ cursor: "pointer" }}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="card bg-base-100 shadow-xl p-4 sm:p-6">
          <div className="card-body">
            {view === 'overall' ? (
              <section
                id="tabpanel-overall"
                role="tabpanel"
                aria-labelledby="tab-overall"
              >
                <h3 className="card-title text-2xl mb-4">Course Performance (Class Average)</h3>
                <OverallProgressChart data={overallChartData} />
              </section>
            ) : (
              <section
                id="tabpanel-student"
                role="tabpanel"
                aria-labelledby="tab-student"
              >
                <div className="form-control w-full max-w-sm mb-6">
                  <label className="label">
                    <span className="label-text">Select a Student to View Their Progress</span>
                  </label>
                  <select
                    className="select select-bordered select-primary"
                    value={selectedStudentId}
                    onChange={e => setSelectedStudentId(e.target.value)}
                  >
                    <option value="" disabled>Pick a student</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                {selectedStudentData ? (
                  <div>
                    <h3 className="card-title text-2xl mb-4">
                      {selectedStudentData.studentName || 'Unnamed Student'}'s Progress
                    </h3>
                    <StudentProgressChart data={selectedStudentData.courses} />
                  </div>
                ) : (
                  <div className="text-center text-base-content/60 p-10 min-h-[400px] flex items-center justify-center">
                    <p className="text-lg">Please select a student to view their detailed report.</p>
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProgressDashboard;
