// Where files come from. Phones get smaller copies of the big pictures (hq/m/, tribe_m.json): a third of the memory and a much smaller download.
export const touch = matchMedia('(pointer:coarse)').matches;
const HERE = new URL('./', import.meta.url).href, SMALL = new Set('asphalt_c asphalt_n car_bus car_hatch car_sedan car_suv car_truck car_van concrete_c concrete_n dirt_c dirt_n ground_c ground_n imp imp_n lawn_c lawn_n leaves_n real_audi real_citybus real_lexus real_lorry real_patrol stucco_c stucco_n tiles_c tiles_n'.split(' '));
export const hq = f => HERE + (touch && SMALL.has(f.replace('.webp', '')) ? 'hq/m/' : 'hq/') + f;
export const people = touch ? 'hq/m/people.webp' : 'hk/people.webp';
// packed binary data inside a json file: a public link serves json and pictures, but not .glb, .bin, .hdr or .wasm. onp: progress 0..1, size: length of the json file
export async function unpack(url, onp, size) {
  const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url); let j;
  if (onp && size && r.body) { const rd = r.body.getReader(), dec = new TextDecoder(), L = []; let got = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; got += value.length; L.push(dec.decode(value, { stream: true })); onp(Math.min(.99, got / size)); } j = JSON.parse(L.join('')); onp(1); } else j = await r.json();
  const s = atob(j.z), a = new Uint8Array(s.length); j = null; for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
  return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
}
// a packed .glb through any GLTFLoader
export const loadGLB = (loader, url) => unpack(url).then(b => loader.parseAsync(b, HERE));
// the Draco decoder, from its packed file
export function dracoFrom(dr, dir) { const old = dr._loadLibrary.bind(dr); dr.setDecoderPath(dir); dr._loadLibrary = (u, t) => /\.wasm$/.test(u) ? unpack(HERE + 'draco/decoder_wasm.json') : old(u, t); return dr; }
