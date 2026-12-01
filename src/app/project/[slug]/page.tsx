import ProjectDetailClient from "./project-detail-client";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  
  const project = projects.find(
    (p) => p.id === decodedSlug || p.slug === decodedSlug
  );

  if (!project) return { title: 'ไม่พบเนื้อหา' };

  return {
    title: `${project.title}`,
    description: project.description || 'ดูรายละเอียดผลงานการออกแบบและก่อสร้างโดย PHANOMPHRAI PK',
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  
  // ค้นหาข้อมูลโครงการจากข้อมูลในระบบ
  const project = projects.find(
    (p) => p.id === decodedSlug || p.slug === decodedSlug
  );

  if (!project) {
    notFound();
  }

  // โครงการที่เกี่ยวข้อง (หมวดหมู่เดียวกัน)
  const relatedProjects = projects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  return (
    <ProjectDetailClient 
      id={project.id} 
      initialProject={project} 
      relatedProjects={relatedProjects} 
    />
  );
}
