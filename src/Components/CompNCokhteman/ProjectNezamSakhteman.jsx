
import React, { useState, useEffect } from "react";
import DataTable from "./TableView/DataTable";
import MapView from "./MapView/MapView";
import ProjectDetails from "./ProjectView/ProjectDetails";
import DataManagement from "./DataManager/DataManagement"; // اگر داری استفاده‌ش کن
import { getAllRecords } from "./PublicComponent/indexedDBNCokhteman";

const ProjectNezamSakhteman = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    getAllRecords("projects_details")
    .then((data) =>{
          setProjects(data || []);
    })
    .catch((error)=>{
          console.log("❌ خطا در دریافت داده‌ها:", error);
          setProjects([]);
    });
  }, []);

  return (
    <div className="project-container p-4">
      <h2 className="text-xl font-bold mb-4">سامانه پروژه‌های نظام مهندسی</h2>

      <div className="map-view mb-4">
        <MapView projects={projects} />
      </div>

      <div className="table-view mb-4">
        <DataTable
          projects={projects}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
      </div>
      <div className="data-management-section mb-4 "> 
        <DataManagement
          projects={projects} 
          setProjects={setProjects}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />
      </div>
      {/* <div className="details-section">
        <ProjectDetails project={selectedProject} />
      </div> */}
    </div>
  );
};

//   return (
//     <div className="p-4 space-y-4">
//       {/* 🗺️ بخش نمایش روی نقشه */}
//       <MapView projects={projects} />

//       {/* 📋 جدول پروژه‌ها */}
//       <DataTable
//         projects={projects}
//         setSelectedProject={setSelectedProject}
//       />

//       {/* ⚙️ بخش پایین: مدیریت داده‌ها + نمایش جزئیات پروژه */}
//       <div className="flex flex-col md:flex-row gap-4 mt-4">
//         {/* مدیریت داده‌ها */}
//         <div className="flex-1">
//           <DataManagement setProjects={setProjects} />
//         </div>

//         {/* مشاهده جزئیات پروژه انتخاب‌شده */}
//         <div className="flex-1">
//           <ProjectDetails project={selectedProject} />
//         </div>
//       </div>
//     </div>
//   );
// };
export default ProjectNezamSakhteman;












