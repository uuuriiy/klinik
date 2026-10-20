"use client"

import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import { doctorsSchemaTypes } from "@/features/doctors/cms"
import { servicesSchemaTypes } from "@/features/services/cms"
import { sanityConfig } from "@/shared/cms/config"

export const studioConfig = defineConfig({
  basePath: "/studio",
  title: "Клініка — CMS",
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  schema: {
    types: [...servicesSchemaTypes, ...doctorsSchemaTypes],
  },
  plugins: [structureTool(), visionTool({ defaultApiVersion: sanityConfig.apiVersion })],
})
