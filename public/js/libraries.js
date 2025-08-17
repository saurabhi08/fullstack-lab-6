import { loadKmlXml, getPlacemarks } from '/js/shared-kml.js';

async function renderLibraries() {
  const container = document.getElementById('libraries');
  try {
    const xml = await loadKmlXml('/library-data.kml');
    const ns = 'http://www.opengis.net/kml/2.2';
    const placemarks = getPlacemarks(xml);

    const fragment = document.createDocumentFragment();
    placemarks.forEach(pm => {
      const id = pm.getAttribute('id');
      const name = pm.getElementsByTagNameNS(ns, 'name')[0]?.textContent || '';
      const descriptionRaw = pm.getElementsByTagNameNS(ns, 'description')[0]?.textContent || '';

      const div = document.createElement('div');
      const h2 = document.createElement('h2');
      const link = document.createElement('a');
      link.href = `/library/${encodeURIComponent(id)}`;
      link.textContent = name;
      h2.appendChild(link);

      const p = document.createElement('p');
      // description contains HTML entities (e.g., <br/>). Render safely.
      p.innerHTML = descriptionRaw;

      div.appendChild(h2);
      div.appendChild(p);
      fragment.appendChild(div);
    });

    container.textContent = '';
    container.appendChild(fragment);
  } catch (err) {
    container.innerHTML = '<p>Failed to load libraries.</p>';
    console.error(err);
  }
}

renderLibraries();


