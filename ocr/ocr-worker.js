// Serves the English language data from a base64 text file, then starts the Tesseract worker.
const realFetch = self.fetch.bind(self);
self.fetch = async (url, ...rest) => {
  const u = String(url);
  if (u.endsWith('/eng.traineddata.gz')) {
    const r = await realFetch(u.replace(/eng\.traineddata\.gz$/, 'eng-traineddata-gz.b64.txt'));
    if (!r.ok) return r;
    const bin = atob((await r.text()).trim());
    const data = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
    return new Response(data);
  }
  return realFetch(url, ...rest);
};
importScripts('worker.min.js');
