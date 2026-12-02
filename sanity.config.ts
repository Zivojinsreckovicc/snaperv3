"use client";

/**
 * Sanity Studio config for the embedded Studio mounted at /studio
 * (see app/studio/[[...tool]]/page.tsx).
 *
 * One Studio, one project, two workspaces (one dataset per site):
 *   /studio/com -> dataset from NEXT_PUBLIC_SANITY_DATASET (`production`),
 *                  English blog on snaperdigital.com
 *   /studio/rs  -> dataset `rs`, Serbian blog on snaperdigital.rs
 *
 * Sanity requires every workspace basePath to have the same number of
 * segments, so the .com workspace lives at /studio/com; /studio itself still
 * opens the Studio and lands on the first workspace.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { table } from "@sanity/table";
import { codeInput } from "@sanity/code-input";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

/** Dataset read by snaperdigital.rs (see the snaperv3-rs repo). */
const RS_DATASET = "rs";

const plugins = () => [
  structureTool({ structure }),
  // Spreadsheet-style table editor for the blog body.
  table(),
  // Syntax-highlighted code editor for the blog body.
  codeInput(),
  // GROQ playground, available at /studio/{workspace}/vision
  visionTool({ defaultApiVersion: apiVersion }),
];

export default defineConfig([
  {
    // Name kept from the single-workspace setup so existing local state and
    // `sanity ... --workspace snaperdigital` keep working.
    name: "snaperdigital",
    title: "Snaper Digital · .com (EN)",
    subtitle: dataset,
    basePath: "/studio/com",
    projectId,
    dataset,
    schema,
    plugins: plugins(),
  },
  {
    name: "snaperdigital-rs",
    title: "Snaper Digital · .rs (SR)",
    subtitle: RS_DATASET,
    basePath: "/studio/rs",
    projectId,
    dataset: RS_DATASET,
    schema,
    plugins: plugins(),
  },
]);
