"use client"

import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import { doctorsSchemaTypes } from "@/features/doctors/cms"
import { newsSchemaTypes } from "@/features/news/cms"
import { rehabilitationSchemaTypes } from "@/features/rehabilitation/cms"
import { servicesSchemaTypes } from "@/features/services/cms"
import { sanityConfig } from "@/shared/cms/config"
import { sharedSchemaTypes } from "@/shared/cms/object-types"

export const studioConfig = defineConfig({
  basePath: "/studio",
  title: "orthotrauma.clh — CMS",
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  schema: {
    types: [
      ...sharedSchemaTypes,
      ...servicesSchemaTypes,
      ...doctorsSchemaTypes,
      ...rehabilitationSchemaTypes,
      ...newsSchemaTypes,
    ],
  },
  plugins: [structureTool(), visionTool({ defaultApiVersion: sanityConfig.apiVersion })],
})
