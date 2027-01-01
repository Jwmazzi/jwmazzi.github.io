// Home page map: MapLibre + a PMTiles basemap styled to match the blog.
// Works from a GeoJSON file (public/data/work.geojson). maplibre-gl and
// pmtiles are copied into /vendor/ by eleventy.config.js.
import * as maplibregl from "/vendor/maplibre/maplibre-gl.mjs";

maplibregl.setWorkerUrl("/vendor/maplibre/maplibre-gl-worker.mjs");
maplibregl.addProtocol("pmtiles", new window.pmtiles.Protocol().tile);

// Blog palette (keep in sync with :root in index.css).
const C = {
  white: "#f6f2ec",
  purple: "#5b4460",
  orange: "#b0663b",
  black: "#21251f",
  water: "#cfc8d6",
  park: "#dde0cf",
  building: "#e7ddd0",
  road: "#ffffff",
  casing: "#c9b8a4",
};

// Glyphs (fonts for labels) still load from Protomaps; self-host later.
const GLYPHS = "https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf";
const FONT = ["Noto Sans Regular"];

const tilesUrl = new URL("/tiles/brunswick.pmtiles", location.href).href;

const roadWidth = (major, medium, minor) => [
  "interpolate", ["exponential", 1.6], ["zoom"],
  12, ["match", ["get", "kind"], "major_road", major * 0.6, "medium_road", medium * 0.6, minor * 0.6],
  19, ["match", ["get", "kind"], "major_road", major * 9, "medium_road", medium * 9, minor * 9],
];

const road = (id, paint, extra = {}) => ({
  id, type: "line", source: "base", "source-layer": "roads",
  layout: { "line-cap": "round", "line-join": "round" },
  filter: ["in", ["get", "kind"], ["literal", ["highway", "major_road", "medium_road", "minor_road"]]],
  paint, ...extra,
});

const style = {
  version: 8,
  glyphs: GLYPHS,
  sources: {
    base: {
      type: "vector",
      url: `pmtiles://${tilesUrl}`,
      attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>, <a href="https://protomaps.com">Protomaps</a>',
    },
  },
  layers: [
    { id: "bg", type: "background", paint: { "background-color": C.white } },
    {
      id: "parks", type: "fill", source: "base", "source-layer": "landuse",
      filter: ["in", ["get", "kind"], ["literal", ["park", "forest", "wood", "nature_reserve", "grassland", "cemetery", "playground", "golf_course"]]],
      paint: { "fill-color": C.park },
    },
    {
      // Only tagged water bodies. Untagged OSM fragments (creek mouths,
      // backwater slivers) render as jagged wedges; streams still draw as
      // lines below.
      id: "water", type: "fill", source: "base", "source-layer": "water",
      filter: ["in", ["get", "kind_detail"], ["literal", ["river", "lake", "basin"]]],
      paint: { "fill-color": C.water },
    },
    {
      id: "waterway", type: "line", source: "base", "source-layer": "water",
      filter: ["==", ["geometry-type"], "LineString"],
      paint: { "line-color": C.water, "line-width": 1.5 },
    },
    { id: "buildings", type: "fill", source: "base", "source-layer": "buildings", minzoom: 14, paint: { "fill-color": C.building } },
    road("road-casing", { "line-color": C.casing, "line-width": roadWidth(1.7, 1.4, 1.2) }),
    road("road", { "line-color": C.road, "line-width": roadWidth(1.2, 1, 0.8) }),
    {
      id: "road-labels", type: "symbol", source: "base", "source-layer": "roads", minzoom: 15,
      filter: ["has", "name"],
      layout: { "symbol-placement": "line", "text-field": ["get", "name"], "text-font": FONT, "text-size": 11 },
      paint: { "text-color": C.black, "text-halo-color": C.white, "text-halo-width": 1.5, "text-opacity": 0.7 },
    },
    {
      id: "places", type: "symbol", source: "base", "source-layer": "places",
      filter: ["in", ["get", "kind"], ["literal", ["locality", "neighbourhood"]]],
      layout: { "text-field": ["get", "name"], "text-font": FONT, "text-size": 13, "text-transform": "uppercase", "text-letter-spacing": 0.1 },
      paint: { "text-color": C.purple, "text-halo-color": C.white, "text-halo-width": 1.5 },
    },
  ],
};

// Extent of the PMTiles extract (public/tiles/brunswick.pmtiles), as
// [[west, south], [east, north]]. Keep in sync with the --bbox used in
// `pmtiles extract`: outside it the basemap is blank.
const TILE_BOUNDS = [[-77.73, 39.25], [-77.52, 39.39]];
const MIN_ZOOM = 11;

// City limits bounding box (from boundary.geojson). The map opens here so it
// never has to jump once the data arrives.
const TOWN_BOUNDS = [[-77.6506, 39.3025], [-77.6025, 39.3374]];

const getJSON = (url) => fetch(url).then((r) => r.json());

const el = document.getElementById("map");
const map = new maplibregl.Map({
  container: el,
  style,
  bounds: TOWN_BOUNDS,
  fitBoundsOptions: { padding: 30 },
  minZoom: MIN_ZOOM,
  maxZoom: 19,
  maxBounds: TILE_BOUNDS, // stops panning/zooming out past the basemap
  // On touch screens, one finger scrolls the page; two fingers move the map.
  cooperativeGestures: matchMedia("(pointer: coarse)").matches,
});
map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

// "Reset view" button, stacked under the zoom buttons.
class HomeControl {
  onAdd() {
    this.el = document.createElement("div");
    this.el.className = "maplibregl-ctrl maplibregl-ctrl-group";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map-home";
    btn.title = "Reset view";
    btn.setAttribute("aria-label", "Reset view");
    btn.onclick = () => map.fitBounds(TOWN_BOUNDS, { padding: 30 });
    this.el.append(btn);
    return this.el;
  }
  onRemove() {
    this.el.remove();
  }
}
map.addControl(new HomeControl(), "top-right");

// Hide the loading spinner once the map has rendered (or after 10 s, so an
// error can never leave it spinning forever).
const loading = el.parentElement.querySelector(".map-loading");
const ready = () => loading?.classList.add("done");
setTimeout(ready, 10000);

map.on("load", async () => {
  const [boundary, data] = await Promise.all([
    getJSON("/data/boundary.geojson"),
    getJSON("/data/work.geojson"),
  ]);

  // Extra layers follow the same pattern: add a GeoJSON source, then the
  // layers that style it. Added first so they sit under the markers below.
  map.addSource("boundary", { type: "geojson", data: boundary });
  map.addLayer({
    id: "boundary-fill", type: "fill", source: "boundary",
    paint: { "fill-color": C.purple, "fill-opacity": 0.04 },
  });
  map.addLayer({
    id: "boundary-line", type: "line", source: "boundary",
    layout: { "line-join": "round" },
    paint: { "line-color": C.purple, "line-width": 2, "line-dasharray": [3, 2] },
  });

  map.addSource("work", { type: "geojson", data });
  map.addLayer({
    id: "work", type: "circle", source: "work",
    paint: {
      "circle-radius": 9,
      "circle-color": C.orange,
      "circle-stroke-color": C.purple,
      "circle-stroke-width": 3,
    },
  });
  map.addLayer({
    id: "work-labels", type: "symbol", source: "work", minzoom: 14.5,
    layout: { "text-field": ["get", "title"], "text-font": FONT, "text-size": 12, "text-offset": [0, 1.2], "text-anchor": "top", "text-optional": true },
    paint: { "text-color": C.black, "text-halo-color": C.white, "text-halo-width": 1.5 },
  });

  map.once("idle", ready);

  map.on("click", "work", (e) => {
    const f = e.features[0];
    const { title, description, url } = f.properties;
    const box = document.createElement("div");
    const h = document.createElement("strong");
    h.textContent = title;
    box.append(h);
    if (description) {
      const p = document.createElement("p");
      p.textContent = description;
      box.append(p);
    }
    if (url) {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = "Read more";
      box.append(a);
    }
    new maplibregl.Popup({ offset: 14, closeButton: false })
      .setLngLat(f.geometry.coordinates)
      .setDOMContent(box)
      .addTo(map);
  });
  map.on("mouseenter", "work", () => (map.getCanvas().style.cursor = "pointer"));
  map.on("mouseleave", "work", () => (map.getCanvas().style.cursor = ""));
});

map.on("error", (e) => console.error("[map]", e.error?.message ?? e));
