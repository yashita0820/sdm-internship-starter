
import { Link, useParams } from "react-router-dom";

const courseData = {
  1: { title: "React Fundamentals", description: "Learn components, props, state, hooks, and React Router." },
  2: { title: "JavaScript Essentials", description: "Explore variables, functions, arrays, objects, and modern JavaScript." },
  3: { title: "UI/UX Design Basics", description: "Understand layouts, colors, typography, and user-friendly interfaces." },
};

function CourseDetails() {
  const { id } = useParams();
  const course = courseData[id];

  if (!course) {
    return <section className="page-container"><h1>Course not found</h1><Link to="/courses">Back to Courses</Link></section>;
  }

  return (
    <section className="page-container detail-card">
      <span className="eyebrow">COURSE DETAILS</span>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <Link to="/courses" className="btn primary">← Back to Courses</Link>
    </section>
  );
}

export default CourseDetails;
