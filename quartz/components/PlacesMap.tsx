import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "./types";
import { classNames } from "../util/lang";
import { resolveRelative } from "../util/path";
import z from "zod";
import { frontmatterSchema } from "../schemata";

const PlacesMap: QuartzComponent = ({
  fileData,
  allFiles,
  displayClass,
}: QuartzComponentProps) => {
  if (!fileData.frontmatter?.isMapPage) {
    return null;
  }

  // Strict alignment with Zod schema definition
  const places = allFiles
    .filter(
      (f) =>
        f.frontmatter?.type &&
        f.frontmatter?.coordinates &&
        Array.isArray(f.frontmatter.coordinates) &&
        f.frontmatter.coordinates.length === 2,
    )
    .map((f) => {
      const frontmatter = z.parse(frontmatterSchema, f.frontmatter);
      const dissolutionDate = frontmatter.dissolutionDate ?? null;
      return {
        title: frontmatter.title || String(f.name ?? f.slug ?? ""),
        url: resolveRelative(fileData.slug!, f.slug!),
        lat: frontmatter.coordinates![0],
        lng: frontmatter.coordinates![1],
        type: frontmatter.type || "Place",
        foundingDate: frontmatter.foundingDate || null,
        isDefunct:
          dissolutionDate !== null ||
          (frontmatter.tags?.includes("defunct") ?? false),
        dissolutionDate,
      };
    })
    .sort((a, b) =>
      (a.title ?? "").localeCompare(b.title ?? "", "uk", { numeric: true }),
    );

  return (
    <div class={classNames(displayClass, "places-map-container")}>
      <div
        id="quartz-map"
        style={{
          height: "70vh",
          width: "100%",
          borderRadius: "8px",
          zIndex: 0,
        }}
      ></div>
      <details class="places-map-list">
        <summary>Місця на мапі ({places.length})</summary>
        <ul>
          {places.map((place) => (
            <li>
              <a class="internal" href={place.url}>
                {place.title}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <script
        id="map-data"
        type="application/json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(places).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
};

PlacesMap.css = `
.places-map-container {
  margin: 2rem 0;
  border: 1px solid var(--lightgray);
  border-radius: 8px;
}
.places-map-list {
  padding: 1rem;
}
.places-map-list summary {
  cursor: pointer;
}
/* Ensure popups adapt to Quartz's dark/light modes */
.leaflet-popup-content-wrapper {
  background: var(--light);
  color: var(--dark);
  border: 1px solid var(--lightgray);
}
.leaflet-popup-tip {
  background: var(--light);
}
.leaflet-popup-content a {
  color: var(--tertiary);
}
.custom-quartz-marker {
  background: transparent;
  border: none;
}
`;

PlacesMap.afterDOMLoaded = `
  const loadDependency = (type, url) => new Promise((resolve) => {
    if (document.querySelector(\`\${type}[href="\${url}"], \${type}[src="\${url}"]\`)) return resolve();
    const el = document.createElement(type === 'link' ? 'link' : 'script');
    if (type === 'link') { el.rel = 'stylesheet'; el.href = url; }
    else { el.src = url; }
    el.onload = resolve;
    document.head.appendChild(el);
  });

  const typeConfig = {
    'AdministrativeArea': { label: 'Адміністративна одиниця', color: '#a64233' },
    'GovernmentOrganization': { label: 'Урядова організація', color: '#087568' },
    'Organization': { label: 'Організація', color: '#986000' },
    'Place': { label: 'Населений пункт', color: '#2463a9' },
    'PlaceOfWorship': { label: 'Культова споруда', color: '#75439c' }
  };

  const hexToLinearRgb = (hex) => [1, 3, 5].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });

  // Oklab conversion matrices: https://bottosson.github.io/posts/oklab/
  const hexToOklab = (hex) => {
    const [r, g, b] = hexToLinearRgb(hex);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    ];
  };

  const oklabToHex = ([lightness, a, b]) => {
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (lightness - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    const linearRgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ];
    return '#' + linearRgb.map((channel) => {
      const clipped = Math.max(0, Math.min(1, channel));
      const srgb = clipped <= 0.0031308 ? 12.92 * clipped : 1.055 * clipped ** (1 / 2.4) - 0.055;
      return Math.round(255 * srgb).toString(16).padStart(2, '0');
    }).join('');
  };

  const averageMarkerColor = (colors) => {
    if (colors.every((color) => color === colors[0])) return colors[0];

    const sum = [0, 0, 0];
    for (const color of colors) {
      const [lightness, a, b] = hexToOklab(color);
      sum[0] += lightness;
      sum[1] += a;
      sum[2] += b;
    }
    return oklabToHex(sum.map((value) => value / colors.length));
  };

  const contrastingLabelColor = (background) => {
    const [r, g, b] = hexToLinearRgb(background);
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const blackContrast = (luminance + 0.05) / 0.05;
    const whiteContrast = 1.05 / (luminance + 0.05);
    return blackContrast >= whiteContrast ? '#000' : '#fff';
  };

  const pinOutline = 'M12 0C5.373 0 0 5.373 0 12c0 8.442 11.233 23.364 11.603 23.856.208.277.597.277.805 0C12.77 35.364 24 20.442 24 12 24 5.373 18.627 0 12 0z';
  const pinCutout = 'm0 18c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z';
  const createSvgIcon = (color, isDefunct) => {
    const path = isDefunct
      ? \`<path fill="none" stroke="var(--light)" stroke-width="4.5" d="\${pinOutline}"/>
         <path fill="none" stroke="\${color}" stroke-width="2.5" d="\${pinOutline}"/>\`
      : \`<path fill="\${color}" stroke="var(--light)" stroke-width="1.5" d="\${pinOutline}\${pinCutout}"/>\`;
    return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="24px" height="36px" overflow="\${isDefunct ? 'visible' : 'hidden'}">\${path}</svg>\`;
  };

  // Bind execution to Quartz's internal SPA router lifecycle
  document.addEventListener("nav", async () => {
    const mapContainer = document.getElementById('quartz-map');
    
    if (!mapContainer) {
      // Teardown sequence: User navigated away from the map page
      if (window.quartzMapInstance) {
        window.quartzMapInstance.off();
        window.quartzMapInstance.remove();
        window.quartzMapInstance = null;
      }
      return;
    }

    // Teardown sequence: User navigated back to the map page
    if (window.quartzMapInstance) {
      window.quartzMapInstance.off();
      window.quartzMapInstance.remove();
      window.quartzMapInstance = null;
    }

    await Promise.all([
      loadDependency('link', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'),
      loadDependency('link', 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css'),
      loadDependency('link', 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css')
    ]);
    await loadDependency('script', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');
    await loadDependency('script', 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js');

    const rawData = document.getElementById('map-data')?.textContent;
    if (!rawData) return;
    const places = JSON.parse(rawData);

    const map = L.map('quartz-map', { zoomControl: false }).setView([48.764995517698665, 28.163189727188115], 11);
    L.control.zoom({ zoomInTitle: 'Збільшити масштаб', zoomOutTitle: 'Зменшити масштаб' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" title="Бібліотека інтерактивних мап">Leaflet</a>');
    map.on('popupopen', ({ popup }) => {
      const closeButton = popup.getElement()?.querySelector('.leaflet-popup-close-button');
      closeButton?.setAttribute('aria-label', 'Закрити вікно');
    });
    window.quartzMapInstance = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">учасники OpenStreetMap</a>'
    }).addTo(map);

    const markerColors = new WeakMap();
    const markers = L.markerClusterGroup({
      maxClusterRadius: 40,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      iconCreateFunction: (cluster) => {
        const colors = cluster.getAllChildMarkers().map((marker) => markerColors.get(marker));
        const background = averageMarkerColor(colors);
        const label = contrastingLabelColor(background);
        return L.divIcon({
          html: \`<div style="background-color: \${background}; color: \${label}; box-shadow: 0 0 0 5px \${background}66;"><span>\${colors.length}</span></div>\`,
          className: 'marker-cluster',
          iconSize: [40, 40]
        });
      }
    });

    places.forEach(place => {
      const config = typeConfig[place.type] || { label: 'Місце', color: '#9ca3af' };
      
      let datesHtml = '';
      if (place.foundingDate) datesHtml += \`<span style="color: var(--gray);">Засновано: \${place.foundingDate}</span><br>\`;
      if (place.dissolutionDate !== null) datesHtml += \`<span style="color: var(--gray);">Ліквідовано: \${place.dissolutionDate}</span><br>\`;
      else if (place.isDefunct) datesHtml += \`<span style="color: var(--gray);">Ліквідовано: ?</span><br>\`;

      const customIcon = L.divIcon({
        html: createSvgIcon(config.color, place.isDefunct),
        className: 'custom-quartz-marker',
        iconSize: [24, 36],
        iconAnchor: [12, 36], 
        popupAnchor: [0, -36]
      });

      const marker = L.marker([place.lat, place.lng], { icon: customIcon, title: place.title, alt: place.title });
      markerColors.set(marker, config.color);
      marker.bindPopup(\`
        <div style="font-family: var(--bodyFont); line-height: 1.4;">
          <strong><a href="\${place.url}">\${place.title}</a></strong><br>
          <span style="color: var(--gray);">Тип: \${config.label}</span><br>
          \${datesHtml}
        </div>
      \`);
      markers.addLayer(marker);
    });

    map.addLayer(markers);
    
    const ro = new ResizeObserver(() => {
      map.invalidateSize();
    });
    ro.observe(mapContainer);
  });
`;

export default (() => PlacesMap) satisfies QuartzComponentConstructor;
