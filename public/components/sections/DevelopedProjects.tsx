"use client";

import Image from "next/image";
import { useState } from "react";
import { useSound } from "@pipiu/next";
import { Network } from "lucide-react";
import {
  SiPhp,
  SiMysql,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiOpenjdk,
  SiOracle,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiAuth0,
  SiVite,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { IconType } from "react-icons";

import ProjectModal from "../ui/ProjectModal";
import ArchitectureExplorer from "../ui/ArchitectureExplorer";

const iconMap: Record<string, { icon: IconType; color: string }> = {
  php: { icon: SiPhp, color: "#777BB4" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  html5: { icon: SiHtml5, color: "#E34F26" },
  css3: { icon: SiCss3, color: "#1572B6" },
  openjdk: { icon: SiOpenjdk, color: "#f89820" },
  oracle: { icon: SiOracle, color: "#F80000" },
  react: { icon: SiReact, color: "#61DAFB" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  tailwindcss: { icon: SiTailwindcss, color: "#06B6D4" },
  nextdotjs: { icon: SiNextdotjs, color: "#000000" },
  auth0: { icon: SiAuth0, color: "#EB5424" },
  vite: { icon: SiVite, color: "#646CFF" },
  reactnative: { icon: TbBrandReactNative, color: "#61DAFB" },
};

export default function FeaturedProjects() {
  const isPublic = true;
  const { play } = useSound("click");

  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  // Project data
  const projects = [
    {
      title: "SanRoom: Schedule Management System",
      status: "",
      comingSoon: true,
      description:
        "A smart, role-based schedule and room management platform for schools and organizations with automated notifications.",
      tech: "PHP • HTML • JavaScript • CSS",
      icons: ["php", "html5", "javascript", "css3"],
      link: "https://yourportfolio.com/sanroom",
      img: "/img/projects/SanRoom.png",
    },
    {
      title: "JavaFX Desktop Inventory System",
      status: "",
      comingSoon: false,
      description:
        "Full-stack Inventory System for real-time tracking and detailed analytics in fast-paced environments.",
      tech: "Java • JavaFX • SQLite",
      icons: ["openjdk", "oracle"],
      link: "https://www.linkedin.com/posts/asher-basco_inventory-system-management-for-stocks-specially-activity-7389631159699349504-2HSt?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEZNFwQBI4uR7Lc5MB7W0feYqZjblliALL8",
      img: "/img/projects/Inventory.png",
    },
    {
      title: "Dev-Linked",
      status: "",
      comingSoon: true,
      description:
        "A next-gen social space for developers to share logs, code snippets, and collaborate with secure authentication.",
      tech: "Next.js • TypeScript • Tailwind • Auth0",
      icons: ["nextdotjs", "typescript", "tailwindcss", "auth0"],
      link: "#",
      img: "/img/projects/Dev_Linked.png",
    },
    {
      title: "FreshFlow",
      status: "",
      comingSoon: true,
      description:
        "Optimizing workflow and resource management for modern teams with real-time updates.",
      tech: "React Native • TypeScript • Tailwind",
      icons: ["reactnative", "typescript", "tailwindcss"],
      link: "#",
      img: "/img/projects/FreshFlow_UI.png",
    },
    {
      title: "Midnight Cafe",
      status: "",
      comingSoon: true,
      description: [
        "Interactive booking experience",
        "Magic Link security",
        "PDF report generation",
        "Modern UI with Vite performance",
      ],
      tech: "React • Vite • TypeScript • Tailwind",
      icons: ["react", "vite", "typescript", "tailwindcss"],
      link: "https://midnight-cafe-nu.vercel.app",
      img: "/img/projects/CafeWebsite.png",
    },
  ];

  // Shared Pipiu click sound handler
  const handleClickSound = (event: React.MouseEvent<HTMLElement>) => {
    void play(undefined, event.nativeEvent);
  };

  // Open project details
  const handleOpenDetails = (
    event: React.MouseEvent<HTMLButtonElement>,
    project: (typeof projects)[number],
  ) => {
    handleClickSound(event);
    setSelectedProject(project);
  };

  // Open architecture explorer
  const handleOpenArchitecture = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    handleClickSound(event);
    setIsArchitectureOpen(true);
  };

  const renderDescription = (description: string | string[]): string => {
    if (Array.isArray(description)) {
      return description.slice(0, 2).join(", ") + "...";
    }

    return description.length > 100
      ? description.slice(0, 100) + "..."
      : description;
  };

  return (
    <section id="work" className="mx-auto mb-24 max-w-7xl px-6">
      <h2 className="mb-10 text-3xl font-bold text-black">
        Developed Projects
      </h2>

      {!isPublic ? (
        <div className="flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50/50 py-24">
          <h3 className="text-2xl font-bold text-gray-900">
            Innovation in Progress
          </h3>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => {
            const isComingSoon = project.comingSoon;
            const isJavaFX =
              project.title === "JavaFX Desktop Inventory System";

            return (
              <div
                key={project.title}
                className="group relative flex min-h-[420px] flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Project Image */}
                <div className="relative mb-4 h-48 w-full overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover transition-transform duration-500 ${
                      !isComingSoon ? "group-hover:scale-105" : ""
                    }`}
                  />

                  {isComingSoon && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                      <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Information */}
                <h3 className="mb-2 text-lg font-bold text-black">
                  {project.title}
                </h3>

                <p className="mb-4 flex-grow text-sm leading-relaxed text-gray-600">
                  {renderDescription(project.description)}
                </p>

                {/* Actions and Technology Icons */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {isComingSoon ? (
                      <button
                        type="button"
                        onClick={(event) => handleOpenDetails(event, project)}
                        className="rounded-lg bg-gray-100 px-6 py-2.5 text-sm font-bold cursor-pointer text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                      >
                        Details
                      </button>
                    ) : (
                      <>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleClickSound}
                          className="rounded-lg bg-black px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-gray-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                        >
                          View Project
                        </a>

                        {isJavaFX && (
                          <button
                            type="button"
                            onClick={handleOpenArchitecture}
                            className="inline-flex items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm font-bold cursor-pointer text-violet-700 transition-all duration-200 hover:border-violet-300 hover:bg-violet-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
                          >
                            <Network size={16} />
                            Explore Architecture
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Technology Icons */}
                  <div className="flex -space-x-2">
                    {project.icons.map((slug, index) => {
                      const iconData = iconMap[slug];

                      if (!iconData) return null;

                      const TechIcon = iconData.icon;

                      return (
                        <div
                          key={`${slug}-${index}`}
                          title={slug}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm"
                        >
                          <TechIcon
                            className="h-5 w-5"
                            style={{ color: iconData.color }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Details Modal */}
      <ProjectModal
        open={selectedProject !== null}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Architecture Explorer Modal */}
      <ArchitectureExplorer
        open={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />
    </section>
  );
}
