import {
  loadQuartzConfig,
  loadQuartzLayout,
} from "./quartz/plugins/loader/config-loader";
import { applyUkrainianLocalization } from "./quartz/localization";
import { componentRegistry } from "./quartz/components/registry";
// @ts-ignore: Quartz bundles inline scripts as text.
import localizationScript from "./quartz/localization/ui.inline";
// @ts-ignore: Quartz bundles inline scripts as text.
import mobileExplorerScript from "./quartz/components/scripts/mobileExplorer.inline";
// @ts-ignore: Quartz bundles inline scripts and styles as text.
import footnotePreviewScript from "./quartz/components/scripts/footnotePreview.inline";
// @ts-ignore: Quartz bundles inline scripts and styles as text.
import footnotePreviewStyle from "./quartz/components/styles/footnotePreview.scss";

type ExplorerNode = { slug: string; displayName: string };

componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  // Explorer serializes this function for use in the browser.
  sortFn: (a: ExplorerNode, b: ExplorerNode) => {
    const order: Record<string, number> = {
      map: 0,
      author: 1,
      "settlement/index": 2,
      "registrar/index": 3,
      "administrative-division/index": 4,
    };
    const first = order[a.slug] ?? Infinity;
    const second = order[b.slug] ?? Infinity;
    return first !== second
      ? first - second
      : a.displayName.localeCompare(b.displayName, "uk", {
          numeric: true,
          sensitivity: "base",
        });
  },
});

const config = applyUkrainianLocalization(
  await loadQuartzConfig(),
  localizationScript,
);
config.plugins.transformers.push({
  name: "SharhorootsMobileExplorer",
  externalResources: () => ({
    js: [
      {
        script: mobileExplorerScript,
        loadTime: "afterDOMReady",
        contentType: "inline",
      },
    ],
  }),
});
config.plugins.transformers.push({
  name: "SharhorootsFootnotePreviews",
  externalResources: () => ({
    css: [{ inline: true, content: footnotePreviewStyle }],
    js: [
      {
        script: footnotePreviewScript,
        loadTime: "afterDOMReady",
        contentType: "inline",
      },
    ],
  }),
});
export default config;
export const layout = await loadQuartzLayout();
