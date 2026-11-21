"use client";

import { useEffect } from "react";
import * as client from "../../client";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import { useModulesStore } from "../../../store/modulesStore";

export default function Modules() {
  const { cid } = useParams<{ cid: string }>();
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  useEffect(() => {
    let active = true;
    client.findModulesForCourse(cid).then((modules) => {
      if (active) setModules(modules);
    }).catch(() => { if (active) window.alert("Unable to load modules."); });
    return () => { active = false; };
  }, [cid, setModules]);
  return (
    <div>
      <ModulesControls />
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.filter((module) => module.course === cid).map((module) => (
          <Module key={module._id} module={module} />
        ))}
      </ul>
    </div>
  );
}
