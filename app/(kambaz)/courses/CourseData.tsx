"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useAccountContext } from "../account/AccountContext";
import { useCoursesStore, type Course } from "../store/coursesStore";
import { useEnrollmentsStore } from "../store/enrollmentsStore";
import * as client from "./client";

export default function CourseData({ children }: { children: ReactNode }) {
  const { currentUser } = useAccountContext();
  const userId = currentUser?._id ?? "";
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [errorFor, setErrorFor] = useState<string | null>(null);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const setEnrolledCourses = useEnrollmentsStore((state) => state.setEnrolledCourses);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [courses, enrolled]: [Course[], Course[]] = await Promise.all([
        client.fetchAllCourses(),
        userId ? client.findMyCourses() : Promise.resolve([]),
      ]);
      if (!active) return;
      setCourses(courses);
      setEnrolledCourses(userId, enrolled.map((course) => course._id));
      setLoadedFor(userId);
      setErrorFor(null);
    };
    load().catch(() => { if (active) setErrorFor(userId); });
    return () => { active = false; };
  }, [userId, setCourses, setEnrolledCourses]);

  if (errorFor === userId) return <p role="alert">Unable to load courses. Refresh to try again.</p>;
  if (loadedFor !== userId) return <p>Loading courses…</p>;
  return children;
}
