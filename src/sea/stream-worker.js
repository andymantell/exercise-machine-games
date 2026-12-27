import { solveStream } from './stream.js';

onmessage = ({ data }) => { const s = solveStream(data).at(data.hour); postMessage(s, [s.u.buffer, s.v.buffer]); };
