import { canonicalUrl } from "../util/canonical";
import type { QuartzComponent } from "./types";

export const PrintPublication: QuartzComponent = ({ cfg, fileData }) => {
  const { publisher, baseUrl } = cfg;
  const url =
    baseUrl && fileData.slug && fileData.slug !== "404"
      ? canonicalUrl(baseUrl, fileData.slug)
      : undefined;

  if (!publisher && !url) return null;

  return (
    <div class="print-publication">
      {publisher && (
        <p>
          {publisher.name}
          {publisher.email && (
            <>
              {" · "}
              <a href={`mailto:${publisher.email}`}>{publisher.email}</a>
            </>
          )}
        </p>
      )}
      {url && (
        <p>
          <a href={url}>{url}</a>
        </p>
      )}
    </div>
  );
};
