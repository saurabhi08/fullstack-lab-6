export async function loadKmlXml(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load KML: ${response.status}`);
  }
  const text = await response.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'application/xml');
  return doc;
}

export function getPlacemarks(doc) {
  const ns = 'http://www.opengis.net/kml/2.2';
  return Array.from(doc.getElementsByTagNameNS(ns, 'Placemark'));
}

export function getPlacemarkById(doc, id) {
  // Some XML parsers only support getElementById when the attribute type is declared as ID.
  // Fall back to a generic attribute selector which works without namespaces.
  return doc.getElementById(id) || doc.querySelector(`[id="${CSS.escape(id)}"]`);
}


