
import { Link } from "react-router-dom";

const courses = [
  { id: 1, title: "React Fundamentals", category: "Frontend", duration: "4 weeks", icon: "⚛️" },
  { id: 2, title: "JavaScript Essentials", category: "Programming", duration: "3 weeks", icon: "💛" },
  { id: 3, title: "UI/UX Design Basics", category: "Design", duration: "2 weeks", icon: "🎨" },
];

function Courses() {
  return (
    <section className="page-container">
      <span className="eyebrow">EXPLORE & GROW</span>
      <h1>Explore Courses</h1>
      <p className="page-intro">Find your next learning adventure.</p>

      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <div className="course-icon">{course.icon}</div>
            <span className="category">{course.category}</span>
            <h2>{course.title}</h2>
            <p>{course.duration}</p>
            <Link to={`/courses/${course.id}`} className="course-link">
              View Course →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
