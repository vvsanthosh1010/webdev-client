"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const { currentUser } = useAccountContext();

  const reload = async () => {
    setCourses(await client.fetchAllCourses());
    if (currentUser) {
      const mine = await client.findMyCourses();
      setEnrolledIds(mine.map((item: Course) => item._id));
    } else {
      setEnrolledIds([]);
    }
  };

  useEffect(() => {
    reload();
  }, [currentUser]);

  const onAddCourse = async () => {
    await client.createCourse(course);
    await reload();
  };

  const onUpdateCourse = async () => {
    await client.updateCourse(course);
    await reload();
  };

  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    await reload();
  };

  const shownCourses =
    currentUser && !showAllCourses
      ? courses.filter((c) => enrolledIds.includes(c._id))
      : courses;

  return (
    <div id="wd-dashboard">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        {currentUser && (
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
              id="wd-enrollments-btn"
              onClick={() => setShowAllCourses(!showAllCourses)}
            >
              Enrollments
            </button>
            <button
              type="button"
              className="rounded bg-neutral-600 px-3 py-1.5 text-sm text-white"
              id="wd-enrollments-toggle"
              onClick={() => setShowAllCourses(!showAllCourses)}
            >
              {showAllCourses ? "Sample: My Courses" : "Sample: All Courses"}
            </button>
          </div>
        )}
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-2"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-2"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />
      <input
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-2"
        value={course.number}
        onChange={(e) => setCourse({ ...course, number: e.target.value })}
        id="wd-course-number"
      />
      <input
        type="date"
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-2"
        value={course.startDate?.slice(0, 10)}
        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        id="wd-course-start-date"
      />
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({shownCourses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {shownCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolledIds={enrolledIds}
            onChange={reload}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
          />
        ))}
      </div>
    </div>
  );
}
