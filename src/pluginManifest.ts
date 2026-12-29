/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Growth & Survival Lab Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-growth`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-growth',
  version: '0.1.0-alpha.1',
  moduleId: 'growth',
  kind: 'route-cluster',
  title: 'Growth & Survival Lab Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/models",
  "@hooks/workspaceStore/storeFacades"
]),
  sourceFileCount: 10,
  sourceFiles: Object.freeze([
  "src/components/GrowthAndSurvivalLab.tsx",
  "src/components/GrowthAndSurvivalScreen.tsx",
  "src/components/routes/growth.tsx",
  "src/domain/growthAnalytics.ts",
  "src/domain/growthAnalytics/chartModel.ts",
  "src/domain/growthAnalytics/dayMath.ts",
  "src/domain/growthAnalytics/formatting.ts",
  "src/domain/growthAnalytics/growthSeries.ts",
  "src/domain/growthAnalytics/shared.ts",
  "src/domain/growthAnalytics/survival.ts"
]),
});
