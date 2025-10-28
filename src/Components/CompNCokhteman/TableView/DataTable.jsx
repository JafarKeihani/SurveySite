
import React, { useState, useEffect } from "react";
import { getAllRecords } from "../PublicComponent/indexedDBNCokhteman";

const DataTable = ({ onSelectProject }) => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    getAllRecords("projects_details").then((data) => {
      setProjects(data || []);
    });
  }, []);

  if (!projects || projects.length === 0) {
    return <p style={{ textAlign: "center" }}>داده‌ای برای نمایش وجود ندارد.</p>;
  }

  const columns = Object.keys(projects[0]);

  const filteredProjects = projects.filter((project) =>
    Object.values(project)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div
      // style={{
      //   padding: "20px",
      //   background: "#f4f4f4",
      //   borderRadius: "8px",
      //   // width: "100%",
      // }}
    >
      {/* <h2>نمایش داده‌ها</h2> */}

      {/* 🔍 جستجو */}
      <input
        type="text"
        placeholder="جستجو در تمام فیلدها..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          marginBottom: "10px",
          padding: "5px",
          width: "100%",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      {/* 🧭 جدول */}
      <div
        style={{
          overflowX: "auto",
          overflowY: "auto",
          maxHeight: "60vh",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#fff",
        }}
      >
        <table
          style={{
            minWidth: "1200px",
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
          <thead style={{ backgroundColor: "#ddd", position: "sticky", top: 0 }}>
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  style={{
                    border: "1px solid #ccc",
                    padding: "8px",
                    whiteSpace: "nowrap",
                    textAlign: "center",
                    background: "#eee",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project, i) => (
              <tr
                key={i}
                onClick={() => {
                  setSelectedProject(project);
                  onSelectProject && onSelectProject(project);
                }}
                style={{
                  border: "1px solid #ddd",
                  padding: "6px",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  cursor: "pointer",
                  backgroundColor:
                    selectedProject?.projectCode === project.projectCode
                      ? "#cde4ff"
                      : "white",
                }}
              >
                {columns.map((col, j) => (
                  <td key={j} style={{ border: "1px solid #ddd", padding: "6px" }}>
                    {project[col] ?? "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;





