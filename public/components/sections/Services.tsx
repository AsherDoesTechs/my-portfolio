import Link from "next/link";
import Card from "../ui/Card";
import { FaCode, FaServer, FaPaintBrush } from "react-icons/fa";

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 mb-24">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold mb-4">Services</h2>
        <p className="text-gray-600">
          Practical web and systems work for small businesses, startups, and
          organizations that need something reliable, usable, and ready to
          launch.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card title="Web Development" icon={<FaCode />}>
          Responsive websites and web applications built with React, Next.js,
          TypeScript, JavaScript, PHP, and Tailwind. From landing pages to
          full-stack interfaces with REST APIs and authentication.
        </Card>

        <Card title="Custom Systems" icon={<FaServer />}>
          Inventory, scheduling, and booking systems with database design,
          role-based access, reports, and automation. Built to fit how your
          team actually works.
        </Card>

        <Card title="UI & Performance" icon={<FaPaintBrush />}>
          Clean, accessible interfaces and fast-loading pages. I focus on
          responsive layouts, clear UX, and practical performance improvements
          using modern CSS and front-end tooling.
        </Card>
      </div>

      <div className="mt-8">
        <Link
          href="#contact"
          className="inline-flex items-center gap-2 text-sm font-bold text-black underline underline-offset-4 hover:text-gray-600"
        >
          Start a project
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}