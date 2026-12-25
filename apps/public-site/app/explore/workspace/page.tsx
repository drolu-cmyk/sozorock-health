import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readExploreState } from "../../lib/explore-view-state";
import { ExploreClient } from "../ExploreClient";
import { evidenceDatabaseConfigured } from "../evidence-database";

export const metadata: Metadata = { title: "County planning workspace", robots: { index: false, follow: false } };

/** The county planning workspace. It opens only where its evidence database is configured. */
export default async function WorkspacePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  if (!evidenceDatabaseConfigured()) notFound();
  const params = new URLSearchParams(Object.entries(query).flatMap(([key, value]) => (typeof value === "string" ? [[key, value]] : [])));
  return <ExploreClient initialState={readExploreState(params)} />;
}
