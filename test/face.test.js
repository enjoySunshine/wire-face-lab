const test = require('node:test');
const assert = require('node:assert');
const polygonize = require('../index.js').polygonize;
test('a square of four wires makes one face', () => {
  const segs = [[[0,0],[1,0]],[[1,0],[1,1]],[[1,1],[0,1]],[[0,1],[0,0]]];
  const fc = { type:'FeatureCollection', features: segs.map(s => ({
    type:'Feature', properties:{}, geometry:{ type:'LineString', coordinates:s }
  }))};
  const out = polygonize(fc);
  assert.strictEqual(out.features.length, 1);
  assert.strictEqual(out.features[0].geometry.type, 'Polygon');
});
