import React from "react";

const ProjectDetails = ({ project }) => {
  if (!project) {
    return (
      <div className="p-4 border rounded-xl bg-gray-50 text-gray-600 text-center">
        هیچ پروژه‌ای انتخاب نشده است.
      </div>
    );
  }

  return (
    <div className="p-4 border rounded-2xl shadow-md bg-white mt-4">
      <h3 className="text-lg font-bold mb-3 text-blue-700">جزئیات پروژه</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <span className="font-semibold">کد پروژه:</span> {project.projectCode}
        </div>
        <div>
          <span className="font-semibold">مالک:</span> {project.ownerName}
        </div>
        <div>
          <span className="font-semibold">آدرس:</span> {project.address}
        </div>
        <div>
          <span className="font-semibold">مختصات جهانی:</span>{" "}
          {project.globalCoords || "ثبت نشده"}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
