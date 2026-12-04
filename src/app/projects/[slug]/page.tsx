import React from "react";
import ProjectDetail from "../../../components/ProjectDetail.v1";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return <ProjectDetail slug={params.slug} />;
}
