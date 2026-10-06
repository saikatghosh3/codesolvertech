import { prisma } from "@/src/lib/prisma";
import { redirect } from "next/navigation";
import { readAccessToken, verifyAccessToken } from "@/src/lib/auth";
import { ProjectStatus } from "@prisma/client";
import type { Metadata } from "next";

import DashboardWelcomeBanner from "@/src/components/dashboard/DashboardWelcomeBanner";
import DashboardStatsCards from "@/src/components/dashboard/DashboardStatsCards";
import RecentProjectsTable, { DashboardRecentProject } from "@/src/components/dashboard/RecentProjectsTable";
import DashboardActivityAnalytics from "@/src/components/dashboard/DashboardActivityAnalytics";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Overview • CodeSolverTech",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardOverviewPage() {
  const session = await verifyAccessToken(await readAccessToken());

  if (!session) {
    redirect("/dashboard/login?reason=expired");
  }

  let totalCount = 0;
  let publishedCount = 0;
  let draftCount = 0;
  let featuredCount = 0;
  let activeBuildsCount = 0;
  let completedBuildsCount = 0;
  let categories: { category: string; count: number; percentage: number }[] = [];
  let recentProjects: DashboardRecentProject[] = [];
  let isDbConnected = false;

  try {
    const [
      total,
      published,
      draft,
      featured,
      activeBuilds,
      completedBuilds,
      categoryGroups,
      recent,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: ProjectStatus.PUBLISHED } }),
      prisma.project.count({ where: { status: ProjectStatus.DRAFT } }),
      prisma.project.count({ where: { featured: true } }),
      prisma.project.count({ where: { stage: "Active Build" } }),
      prisma.project.count({ where: { stage: "Completed" } }),
      prisma.project.groupBy({
        by: ["category"],
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 4,
      }),
      prisma.project.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          status: true,
          featured: true,
          metrics: true,
          createdAt: true,
        },
      }),
    ]);

    totalCount = total;
    publishedCount = published;
    draftCount = draft;
    featuredCount = featured;
    activeBuildsCount = activeBuilds;
    completedBuildsCount = completedBuilds;
    categories = categoryGroups.map((cg) => ({
      category: cg.category,
      count: cg._count.id,
      percentage: total > 0 ? Math.round((cg._count.id / total) * 100) : 0,
    }));
    recentProjects = recent;
    isDbConnected = true;
  } catch (error) {
    console.warn("[Dashboard Overview] Database query skipped or failed:", error);
    isDbConnected = false;
  }

  return (
    <div className="space-y-8">
      <DashboardWelcomeBanner />

      <DashboardStatsCards
        totalCount={totalCount}
        publishedCount={publishedCount}
        draftCount={draftCount}
        featuredCount={featuredCount}
        isDbConnected={isDbConnected}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
        <div className="xl:col-span-2">
          <RecentProjectsTable projects={recentProjects} />
        </div>
        <div className="xl:col-span-1">
          <DashboardActivityAnalytics
            totalCount={totalCount}
            publishedCount={publishedCount}
            draftCount={draftCount}
            activeBuildsCount={activeBuildsCount}
            completedBuildsCount={completedBuildsCount}
            categories={categories}
            isDbConnected={isDbConnected}
          />
        </div>
      </div>
    </div>
  );
}
