import { notFound } from "next/navigation";
import { LifelineApp } from "@/components/lifeline-app";
const pages = new Set([
  "/",
  "/register",
  "/login",
  "/search",
  "/eligibility",
  "/donation-requests",
  "/funding",
  "/dashboard",
  "/dashboard/profile",
  "/dashboard/funding",
  "/dashboard/my-donation-requests",
  "/dashboard/create-donation-request",
  "/dashboard/all-users",
  "/dashboard/all-blood-donation-request",
]);
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const path = "/" + slug.join("/");
  if (
    !pages.has(path) &&
    !/^\/(requests|dashboard\/edit)\/[A-Za-z0-9-]+$/.test(path)
  )
    notFound();
  return <LifelineApp path={path} />;
}
