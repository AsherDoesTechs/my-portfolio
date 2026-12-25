"use client";

import { useEffect, useState } from "react";
import { useSound } from "@pipiu/next";
import {
  X,
  Monitor,
  PanelsTopLeft,
  Database,
  Users,
  Package,
  Tags,
  ShieldQuestion,
  History,
  Workflow,
  FileCode2,
  Layers3,
  ArrowDown,
  ChevronRight,
  Info,
  LockKeyhole,
  FileText,
  Check,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ArchitectureExplorerProps {
  open: boolean;
  onClose: () => void;
}

interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  responsibilities: string[];
  icon: LucideIcon;
  color: string;
}

interface ArchitectureLayer {
  id: string;
  title: string;
  description: string;
  nodes: ArchitectureNode[];
}

type ArchitectureTab = "architecture" | "database" | "dataflow";

const architectureLayers: ArchitectureLayer[] = [
  {
    id: "presentation",
    title: "Presentation Layer",
    description: "JavaFX views and user interface",
    nodes: [
      {
        id: "main-fxml",
        title: "MainScene.fxml",
        subtitle: "Authentication Interface",
        description:
          "The application's entry interface. It provides the login, registration, and password-reset screens.",
        responsibilities: [
          "Displays login fields and authentication controls.",
          "Provides user registration fields.",
          "Provides security-question-based password recovery.",
          "Connects to MainSceneController.java.",
        ],
        icon: PanelsTopLeft,
        color: "blue",
      },
      {
        id: "inside-fxml",
        title: "InsideScene.fxml",
        subtitle: "Inventory Dashboard",
        description:
          "The main application interface displayed after a successful login. It contains the inventory dashboard, user profile, inventory management, and reports.",
        responsibilities: [
          "Displays the inventory dashboard and stock summary.",
          "Provides inventory management controls.",
          "Displays product and category information.",
          "Contains report filters and report presentation.",
          "Connects to InsideSceneController.java.",
        ],
        icon: Monitor,
        color: "blue",
      },
      {
        id: "category-fxml",
        title: "AddCategory.fxml",
        subtitle: "Category Interface",
        description:
          "An additional JavaFX interface used for creating product categories.",
        responsibilities: [
          "Provides the category creation interface.",
          "Works with the inventory controller's category operations.",
        ],
        icon: FileCode2,
        color: "blue",
      },
    ],
  },
  {
    id: "controllers",
    title: "Controller Layer",
    description: "Application logic and event handling",
    nodes: [
      {
        id: "main-controller",
        title: "MainSceneController.java",
        subtitle: "Authentication Controller",
        description:
          "Controls the login, registration, and password-recovery workflows. It communicates directly with the database through JDBC.",
        responsibilities: [
          "Validates login and registration inputs.",
          "Queries user credentials and account information.",
          "Handles security-question-based password recovery.",
          "Initializes UserSession after successful login.",
          "Loads InsideScene.fxml after authentication.",
        ],
        icon: LockKeyhole,
        color: "violet",
      },
      {
        id: "inside-controller",
        title: "InsideSceneController.java",
        subtitle: "Inventory Controller",
        description:
          "The primary controller for inventory operations. It handles JavaFX events, executes SQL queries, updates application data, and manages report generation.",
        responsibilities: [
          "Loads and displays products for the logged-in user.",
          "Calculates total stock quantities.",
          "Handles product creation, editing, and deletion.",
          "Processes stock withdrawals.",
          "Loads and filters inventory reports.",
          "Generates HTML reports and opens them in the default browser.",
        ],
        icon: Workflow,
        color: "violet",
      },
    ],
  },
  {
    id: "support",
    title: "Application Support",
    description: "Database connectivity, session management, and data models",
    nodes: [
      {
        id: "database-connection",
        title: "DatabaseConnection.java",
        subtitle: "JDBC Connection",
        description:
          "Centralizes SQLite database connectivity using the SQLite JDBC driver. It loads the connection URL from db.properties.",
        responsibilities: [
          "Loads db.properties from the application classpath.",
          "Reads the db.url configuration value.",
          "Loads org.sqlite.JDBC.",
          "Creates connections using DriverManager.",
        ],
        icon: Database,
        color: "emerald",
      },
      {
        id: "user-session",
        title: "UserSession.java",
        subtitle: "Session Management",
        description:
          "Uses a singleton design pattern to hold the currently logged-in user's ID and username during application use.",
        responsibilities: [
          "Stores the current user ID.",
          "Stores the current username.",
          "Provides access through getInstance().",
          "Clears the active session through clearSession().",
        ],
        icon: Users,
        color: "emerald",
      },
      {
        id: "product-model",
        title: "Products_Details.java",
        subtitle: "Product Data Model",
        description:
          "Represents an inventory product as a Java object used by the application.",
        responsibilities: [
          "Stores product ID and category.",
          "Stores product name and quantity.",
          "Stores expiration and creation dates.",
          "Stores the associated user ID.",
        ],
        icon: Package,
        color: "emerald",
      },
      {
        id: "category-model",
        title: "Category.java",
        subtitle: "Category Data Model",
        description:
          "Represents a product category using JavaFX properties, allowing its values to be used with JavaFX controls and bindings.",
        responsibilities: [
          "Stores the category ID.",
          "Stores the category name.",
          "Uses SimpleIntegerProperty and SimpleStringProperty.",
        ],
        icon: Tags,
        color: "emerald",
      },
    ],
  },
  {
    id: "database",
    title: "Data Layer",
    description: "Persistent storage using SQLite",
    nodes: [
      {
        id: "sqlite",
        title: "inventory.db",
        subtitle: "SQLite Database",
        description:
          "The local SQLite database used by the JavaFX application. Its connection URL is configured in db.properties.",
        responsibilities: [
          "Persists user account information.",
          "Stores inventory products and categories.",
          "Stores security questions.",
          "Stores user login and logout session records.",
        ],
        icon: Database,
        color: "orange",
      },
    ],
  },
];

const databaseTables = [
  {
    name: "user",
    icon: Users,
    description: "User accounts and security information.",
    columns: [
      "id (PK)",
      "username",
      "password",
      "sec_id",
      "security_answer",
      "last_login",
    ],
  },
  {
    name: "product",
    icon: Package,
    description: "Inventory product records.",
    columns: [
      "Product_id (PK)",
      "name",
      "quantity",
      "category_id",
      "expiration_date",
      "created_at",
      "donated_by",
      "user_id (FK)",
    ],
  },
  {
    name: "category",
    icon: Tags,
    description: "Product categories and their creators.",
    columns: ["category_id (PK)", "category", "created_by (FK)"],
  },
  {
    name: "security",
    icon: ShieldQuestion,
    description: "Available security questions.",
    columns: ["sec_id (PK)", "security_questions"],
  },
  {
    name: "user_sessions",
    icon: History,
    description: "User login and logout records.",
    columns: ["id (PK)", "user_id (FK)", "login_time", "logout_time"],
  },
];

const relationships = [
  {
    from: "user.id",
    to: "product.user_id",
    description: "One user can own multiple inventory products.",
  },
  {
    from: "user.id",
    to: "category.created_by",
    description: "One user can create multiple categories.",
  },
  {
    from: "user.id",
    to: "user_sessions.user_id",
    description: "One user can have multiple session records.",
  },
];

const colorStyles: Record<
  string,
  {
    icon: string;
    background: string;
    badge: string;
    panel: string;
    accent: string;
    selected: string;
  }
> = {
  blue: {
    icon: "text-blue-600",
    background: "bg-blue-50",
    badge: "bg-blue-100 text-blue-700",
    panel: "border-blue-200/80 bg-blue-50/40",
    accent: "bg-blue-500",
    selected: "border-blue-500 bg-blue-50 ring-2 ring-blue-100",
  },
  violet: {
    icon: "text-violet-600",
    background: "bg-violet-50",
    badge: "bg-violet-100 text-violet-700",
    panel: "border-violet-200/80 bg-violet-50/40",
    accent: "bg-violet-500",
    selected: "border-violet-500 bg-violet-50 ring-2 ring-violet-100",
  },
  emerald: {
    icon: "text-emerald-600",
    background: "bg-emerald-50",
    badge: "bg-emerald-100 text-emerald-700",
    panel: "border-emerald-200/80 bg-emerald-50/40",
    accent: "bg-emerald-500",
    selected: "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100",
  },
  orange: {
    icon: "text-orange-600",
    background: "bg-orange-50",
    badge: "bg-orange-100 text-orange-700",
    panel: "border-orange-200/80 bg-orange-50/40",
    accent: "bg-orange-500",
    selected: "border-orange-500 bg-orange-50 ring-2 ring-orange-100",
  },
};

const tabs: { id: ArchitectureTab; label: string; icon: LucideIcon }[] = [
  { id: "architecture", label: "Architecture", icon: Layers3 },
  { id: "database", label: "Database", icon: Database },
  { id: "dataflow", label: "Data Flow", icon: Workflow },
];

const flowArrow = (
  <div className="flex justify-center py-1.5">
    <div className="flex flex-col items-center">
      <div className="h-3 w-px bg-gradient-to-b from-gray-200 to-violet-300" />
      <ArrowDown size={15} className="text-violet-400" />
    </div>
  </div>
);

export default function ArchitectureExplorer({
  open,
  onClose,
}: ArchitectureExplorerProps) {
  const [selectedNode, setSelectedNode] = useState("inside-controller");
  const [activeTab, setActiveTab] = useState<ArchitectureTab>("architecture");

  const { play } = useSound("close");

  const playClick = (event?: React.MouseEvent<HTMLElement>) => {
    if (event) {
      void play(undefined, event.nativeEvent);
    } else {
      void play();
    }
  };

  const handleClose = (event?: React.MouseEvent<HTMLElement>) => {
    playClick(event);
    onClose();
  };

  const handleNodeSelect = (
    nodeId: string,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (selectedNode === nodeId) return;

    playClick(event);
    setSelectedNode(nodeId);
  };

  const handleTabChange = (
    tab: ArchitectureTab,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (activeTab === tab) return;

    playClick(event);
    setActiveTab(tab);
  };

  const allNodes = architectureLayers.flatMap((layer) => layer.nodes);
  const selected = allNodes.find((node) => node.id === selectedNode);

  const selectedLayer = architectureLayers.find((layer) =>
    layer.nodes.some((node) => node.id === selectedNode),
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        play();
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, play]);

  useEffect(() => {
    if (!open) {
      setSelectedNode("inside-controller");
      setActiveTab("architecture");
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-2 backdrop-blur-md sm:p-4 animate-in fade-in duration-200"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose(event);
        }
      }}
    >
      <div
        className="relative flex max-h-[95vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:rounded-3xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="architecture-title"
      >
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-4 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-violet-100 p-1.5 text-violet-700">
                <Workflow size={17} />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 sm:text-xs">
                Interactive Architecture
              </span>

              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                Source-based
              </span>
            </div>

            <h2
              id="architecture-title"
              className="text-lg font-bold text-gray-950 sm:text-2xl"
            >
              JavaFX Desktop Inventory System
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Explore the application's components, database, and data flow.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close architecture explorer"
            className="shrink-0 rounded-lg border border-gray-200 p-2 text-gray-500 transition cursor-pointer hover:bg-gray-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <X size={19} />
          </button>
        </div>

        {/* TECHNOLOGY SUMMARY */}
        <div className="flex flex-wrap gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3 sm:px-7">
          {["Java", "JavaFX", "FXML", "JDBC", "SQLite"].map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-gray-200 bg-white px-3 py-1 text-[10px] font-semibold text-gray-600 sm:text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex gap-1 overflow-x-auto border-b border-gray-200 px-4 sm:px-7">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={(event) => handleTabChange(tab.id, event)}
                aria-pressed={isActive}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-violet-600 text-violet-700"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CONTENT */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {/* ARCHITECTURE TAB */}
          {activeTab === "architecture" && (
            <div className="grid min-h-full lg:grid-cols-[1.35fr_0.85fr]">
              {/* ARCHITECTURE DIAGRAM */}
              <div className="border-b border-gray-200 p-4 sm:p-7 lg:border-b-0 lg:border-r">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">
                        System Architecture
                      </h3>

                      <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-violet-700">
                        Overview
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                      Select a component to inspect its implementation.
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-gray-200 bg-white px-3 py-2 text-center">
                    <p className="text-lg font-black leading-none text-gray-900">
                      04
                    </p>
                    <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Layers
                    </p>
                  </div>
                </div>

                <div className="space-y-0">
                  {architectureLayers.map((layer, layerIndex) => {
                    const layerColor = layer.nodes[0]?.color ?? "violet";
                    const styles = colorStyles[layerColor];

                    const isLayerSelected = layer.nodes.some(
                      (node) => node.id === selectedNode,
                    );

                    return (
                      <div key={layer.id}>
                        <section
                          className={`relative overflow-hidden rounded-2xl border p-3 transition-all duration-200 sm:p-4 ${
                            isLayerSelected
                              ? `${styles.panel} shadow-sm`
                              : "border-gray-200 bg-gray-50/70"
                          }`}
                        >
                          <div
                            className={`absolute bottom-0 left-0 top-0 w-1 ${styles.accent} ${
                              isLayerSelected ? "opacity-100" : "opacity-40"
                            }`}
                          />

                          <div className="mb-3 flex items-start justify-between gap-3 pl-1">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-black ${styles.badge}`}
                                >
                                  0{layerIndex + 1}
                                </span>

                                <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-800 sm:text-sm">
                                  {layer.title}
                                </h4>

                                {isLayerSelected && (
                                  <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-violet-700 shadow-sm">
                                    Active Layer
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 pl-8 text-[10px] leading-relaxed text-gray-500 sm:text-[11px]">
                                {layer.description}
                              </p>
                            </div>

                            <span className="shrink-0 rounded-md border border-white/80 bg-white/80 px-2 py-1 text-[9px] font-bold text-gray-400">
                              {layer.nodes.length}{" "}
                              {layer.nodes.length === 1
                                ? "COMPONENT"
                                : "COMPONENTS"}
                            </span>
                          </div>

                          <div
                            className={`grid gap-2 pl-1 ${
                              layer.nodes.length > 1
                                ? "sm:grid-cols-2"
                                : "grid-cols-1"
                            }`}
                          >
                            {layer.nodes.map((node) => {
                              const Icon = node.icon;
                              const nodeStyles = colorStyles[node.color];
                              const isSelected = selectedNode === node.id;

                              return (
                                <button
                                  key={node.id}
                                  type="button"
                                  onClick={(event) =>
                                    handleNodeSelect(node.id, event)
                                  }
                                  aria-pressed={isSelected}
                                  className={`group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                                    isSelected
                                      ? `${nodeStyles.selected} shadow-md`
                                      : "border-white bg-white shadow-sm hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
                                  }`}
                                >
                                  {isSelected && (
                                    <span
                                      className={`absolute bottom-0 left-0 top-0 w-1 ${nodeStyles.accent}`}
                                    />
                                  )}

                                  <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                                      isSelected
                                        ? `${nodeStyles.background} ${nodeStyles.icon}`
                                        : "bg-gray-50 text-gray-500"
                                    }`}
                                  >
                                    <Icon size={19} />
                                  </span>

                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-xs font-bold text-gray-900">
                                      {node.title}
                                    </span>

                                    <span className="mt-1 block truncate text-[10px] text-gray-500">
                                      {node.subtitle}
                                    </span>
                                  </span>

                                  <span className="flex shrink-0 flex-col items-end gap-1">
                                    {isSelected ? (
                                      <>
                                        <span className="flex items-center gap-1 rounded-full bg-violet-600 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-white">
                                          <Check size={9} />
                                          Selected
                                        </span>

                                        <ChevronRight
                                          size={14}
                                          className="text-violet-600"
                                        />
                                      </>
                                    ) : (
                                      <ChevronRight
                                        size={15}
                                        className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-gray-600"
                                      />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </section>

                        {layerIndex < architectureLayers.length - 1 && (
                          <div className="flex items-center justify-center py-2">
                            <div className="flex items-center gap-2">
                              <div className="h-px w-6 bg-gray-200 sm:w-12" />

                              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-200 bg-violet-50 text-violet-500 shadow-sm">
                                <ArrowDown size={14} />
                              </div>

                              <div className="h-px w-6 bg-gray-200 sm:w-12" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* LEGEND */}
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-gray-200 bg-white px-3 py-3">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    Layer Legend
                  </span>

                  {[
                    { label: "Interface", color: "bg-blue-500" },
                    { label: "Logic", color: "bg-violet-500" },
                    { label: "Support", color: "bg-emerald-500" },
                    { label: "Storage", color: "bg-orange-500" },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500"
                    >
                      <span className={`h-2 w-2 rounded-full ${item.color}`} />
                      {item.label}
                    </span>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3">
                  <div className="flex items-start gap-2">
                    <Info size={15} className="mt-0.5 shrink-0 text-gray-400" />

                    <p className="text-xs leading-relaxed text-gray-500">
                      The controllers communicate directly with SQLite through
                      JDBC. No separate service or repository layer was
                      identified in the inspected source code.
                    </p>
                  </div>
                </div>
              </div>

              {/* COMPONENT DETAILS */}
              <div className="bg-white p-4 sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600">
                      Component Inspector
                    </span>

                    <h3 className="mt-1 text-lg font-bold text-gray-950">
                      Technical Details
                    </h3>
                  </div>

                  <span className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    Inspector
                  </span>
                </div>

                {selected ? (
                  <>
                    <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4">
                      <div className="flex items-start gap-3">
                        {(() => {
                          const SelectedIcon = selected.icon;
                          const selectedStyles = colorStyles[selected.color];

                          return (
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${selectedStyles.background} ${selectedStyles.icon}`}
                            >
                              <SelectedIcon size={23} />
                            </div>
                          );
                        })()}

                        <div className="min-w-0 flex-1">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-violet-600">
                            Selected Component
                          </span>

                          <h4 className="mt-1 break-words text-base font-extrabold text-gray-950 sm:text-lg">
                            {selected.title}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500">
                            {selected.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-200 pt-3">
                        <span
                          className={`rounded-md px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${colorStyles[selected.color].badge}`}
                        >
                          {selectedLayer?.title}
                        </span>

                        <span className="rounded-md bg-gray-100 px-2 py-1 text-[9px] font-semibold text-gray-500">
                          {selected.id}
                        </span>
                      </div>
                    </div>

                    {/* OVERVIEW */}
                    <div className="mt-5">
                      <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Overview
                      </h4>

                      <p className="text-sm leading-relaxed text-gray-600">
                        {selected.description}
                      </p>
                    </div>

                    {/* RESPONSIBILITIES */}
                    <div className="mt-6">
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Responsibilities
                        </h4>

                        <span className="rounded-full bg-gray-100 px-2 py-1 text-[9px] font-bold text-gray-500">
                          {selected.responsibilities.length} ITEMS
                        </span>
                      </div>

                      <ul className="space-y-3">
                        {selected.responsibilities.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-sm leading-relaxed text-gray-700"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-violet-100 text-[9px] font-bold text-violet-700">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* ARCHITECTURE POSITION */}
                    <div className="mt-7 rounded-xl border border-violet-100 bg-violet-50/60 p-4">
                      <div className="flex items-center gap-2">
                        <Layers3 size={15} className="text-violet-600" />

                        <p className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                          Architecture Position
                        </p>
                      </div>

                      <p className="mt-2 text-sm font-bold text-gray-800">
                        {selectedLayer?.title}
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-gray-500">
                        {selectedLayer?.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-[10px] text-gray-400">
                      <Check size={13} className="text-emerald-500" />
                      Component identified in the inspected project source.
                    </div>
                  </>
                ) : (
                  <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
                    <Layers3 size={28} className="text-gray-300" />

                    <p className="mt-3 text-sm font-semibold text-gray-600">
                      No component selected
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Select a component from the architecture diagram to
                      inspect its details.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* DATABASE TAB */}
          {activeTab === "database" && (
            <div className="p-4 sm:p-7">
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <Database size={20} className="text-orange-600" />

                  <h3 className="text-lg font-bold text-gray-950">
                    SQLite Database
                  </h3>
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  Actual tables identified in the uploaded inventory.db file.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {databaseTables.map((table) => {
                  const Icon = table.icon;

                  return (
                    <div
                      key={table.name}
                      className="rounded-xl border border-gray-200 bg-white p-4 transition hover:border-orange-300 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-orange-50 p-2 text-orange-600">
                          <Icon size={17} />
                        </span>

                        <h4 className="font-bold text-gray-900">
                          {table.name}
                        </h4>
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        {table.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {table.columns.map((column) => (
                          <span
                            key={column}
                            className={`rounded-md px-2 py-1 font-mono text-[10px] ${
                              column.includes("(PK)")
                                ? "bg-violet-50 text-violet-700"
                                : column.includes("(FK)")
                                  ? "bg-blue-50 text-blue-700"
                                  : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {column}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* RELATIONSHIPS */}
              <div className="mt-8">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
                  <Workflow size={17} className="text-violet-600" />
                  Declared Foreign-Key Relationships
                </h3>

                <div className="space-y-2">
                  {relationships.map((relationship) => (
                    <div
                      key={relationship.to}
                      className="flex flex-col gap-2 rounded-xl border border-gray-200 p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="rounded-md bg-gray-100 px-2 py-1 text-gray-700">
                          {relationship.from}
                        </span>

                        <ArrowRight size={14} className="text-gray-400" />

                        <span className="rounded-md bg-blue-50 px-2 py-1 text-blue-700">
                          {relationship.to}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500">
                        {relationship.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-2">
                  <Info size={16} className="mt-0.5 shrink-0 text-amber-700" />

                  <p className="text-xs leading-relaxed text-amber-900">
                    <strong>Schema note:</strong> product.category_id and
                    user.sec_id have matching columns in other tables, but their
                    foreign-key constraints were not declared in the inspected
                    SQLite schema.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* DATA FLOW TAB */}
          {activeTab === "dataflow" && (
            <div className="p-4 sm:p-7">
              <div className="mb-7">
                <h3 className="text-lg font-bold text-gray-950">
                  Application Data Flow
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  How the main application components interact during common
                  operations.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                {/* AUTHENTICATION FLOW */}
                <div className="rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="mb-5 flex items-center gap-2">
                    <LockKeyhole size={19} className="text-blue-600" />

                    <h4 className="font-bold text-gray-900">
                      Authentication Flow
                    </h4>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        title: "MainScene.fxml",
                        detail: "User enters login credentials.",
                      },
                      {
                        title: "MainSceneController.java",
                        detail: "Validates input and executes SQL queries.",
                      },
                      {
                        title: "DatabaseConnection.java",
                        detail: "Provides the SQLite JDBC connection.",
                      },
                      {
                        title: "SQLite: user table",
                        detail: "Account information is queried.",
                      },
                      {
                        title: "UserSession.java",
                        detail:
                          "Stores the authenticated user's ID and username.",
                      },
                      {
                        title: "InsideScene.fxml",
                        detail: "The main application interface is loaded.",
                      },
                    ].map((step, index, array) => (
                      <div key={step.title}>
                        <div className="rounded-lg bg-gray-50 p-3">
                          <p className="text-xs font-bold text-gray-800">
                            {step.title}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-gray-500">
                            {step.detail}
                          </p>
                        </div>

                        {index < array.length - 1 && flowArrow}
                      </div>
                    ))}
                  </div>
                </div>

                {/* INVENTORY FLOW */}
                <div className="rounded-xl border border-gray-200 p-4 sm:p-5">
                  <div className="mb-5 flex items-center gap-2">
                    <Package size={19} className="text-emerald-600" />

                    <h4 className="font-bold text-gray-900">
                      Inventory Management Flow
                    </h4>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        title: "InsideScene.fxml",
                        detail: "User interacts with inventory controls.",
                      },
                      {
                        title: "InsideSceneController.java",
                        detail: "Handles events and executes inventory SQL.",
                      },
                      {
                        title: "UserSession.java",
                        detail:
                          "Provides the current user's ID for scoped operations.",
                      },
                      {
                        title: "DatabaseConnection.java",
                        detail: "Provides a connection to SQLite.",
                      },
                      {
                        title: "SQLite: product and category",
                        detail: "Inventory data is queried or modified.",
                      },
                      {
                        title: "JavaFX TableView",
                        detail:
                          "Product records are displayed in the interface.",
                      },
                    ].map((step, index, array) => (
                      <div key={step.title}>
                        <div className="rounded-lg bg-gray-50 p-3">
                          <p className="text-xs font-bold text-gray-800">
                            {step.title}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-gray-500">
                            {step.detail}
                          </p>
                        </div>

                        {index < array.length - 1 && flowArrow}
                      </div>
                    ))}
                  </div>
                </div>

                {/* REPORT FLOW */}
                <div className="rounded-xl border border-gray-200 p-4 sm:p-5 lg:col-span-2">
                  <div className="mb-5 flex items-center gap-2">
                    <FileText size={19} className="text-orange-600" />

                    <h4 className="font-bold text-gray-900">
                      Inventory Report Generation
                    </h4>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-4">
                    {[
                      {
                        title: "Report Interface",
                        detail:
                          "User selects report filters and views inventory records.",
                      },
                      {
                        title: "Report Controller",
                        detail:
                          "InsideSceneController retrieves and filters report data.",
                      },
                      {
                        title: "HTML Generation",
                        detail: "Print_Button builds a formatted HTML report.",
                      },
                      {
                        title: "Browser Output",
                        detail:
                          "The HTML file is saved locally and opened in the default browser.",
                      },
                    ].map((step, index) => (
                      <div
                        key={step.title}
                        className="relative rounded-lg bg-gray-50 p-3"
                      >
                        <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-[10px] font-bold text-orange-700">
                          {index + 1}
                        </span>

                        <p className="text-xs font-bold text-gray-800">
                          {step.title}
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-gray-500">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 rounded-lg border border-orange-200 bg-orange-50 p-3 text-xs leading-relaxed text-orange-900">
                    The inspected implementation generates an HTML report and
                    opens it in the default browser. This is not a direct
                    printer API integration.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-start gap-2">
                  <Info size={16} className="mt-0.5 shrink-0 text-gray-500" />

                  <p className="text-xs leading-relaxed text-gray-600">
                    This architecture reflects the inspected implementation. The
                    controllers contain much of the application logic and
                    communicate directly with the database; a separate service
                    or repository layer is not represented.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-col gap-2 border-t border-gray-200 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-[10px] text-gray-400 sm:text-[11px]">
            JavaFX Desktop Inventory System · Architecture Overview
          </p>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-black px-5 py-2.5 text-xs font-bold text-white transition cursor-pointer hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Close Explorer
          </button>
        </div>
      </div>
    </div>
  );
}
