import React from 'react';

const shapes = {
  stomach: <><path fill="#f2c1b5" d="M21 3h6v11c0 3 1 5 3 6l-5 6-5-6c1-5 1-10 1-17Z"/><path fill="#edaaa3" d="M25 18c4-5 11-7 15-2 6 7 3 19-5 25-7 5-17 5-22 0-3-3-4-7-2-11 2-4 6-6 9-6 3 0 4-2 5-6Z"/><path fill="#e9a396" d="M13 34c-4-2-8 1-8 5v5h6v-4c0-2 2-2 4-1Z"/><path d="M29 21c6-3 10 1 10 6M16 34c3-4 9-2 14-5" stroke="#c87973"/><path d="M28 30c-3 4-8 4-10 8" stroke="#f8d5cf"/></>,
  intestine: <><rect x="7" y="8" width="34" height="32" rx="9" fill="#f1b6a1"/><path d="M15 14h18v7H15v7h18v6H24v11M7 16h8m18 15h8"/></>,
  plate: <><circle cx="24" cy="24" r="16" fill="#e5e9ec"/><circle cx="24" cy="24" r="10" fill="white"/><path d="M3 8v13m3-13v13m3-13v13m-3 0v20m36-33c-5 7-5 14 0 16v17"/></>,
  rectum: <><path fill="#eeb1a8" d="M12 5h24v9c0 6-5 9-8 12v7l3 8H17l3-8v-7c-3-3-8-6-8-12Z"/><path d="M18 11h12M24 28v13"/><circle cx="29" cy="32" r="3.5" fill="#c96c70"/></>,
  drop: <><path fill="#c9494c" d="M24 4C20 12 9 23 9 31a15 15 0 0 0 30 0C39 23 28 12 24 4Z"/><path d="M15 31c0 5 3 8 7 9"/></>,
  skin: <><path fill="#f1c39e" d="M5 17q10-4 19 0t19 0v9H5Z"/><path fill="#e6a489" d="M5 26h38v8H5Z"/><path fill="#f5d49a" d="M5 34h38v7H5Z"/><path d="M17 7c-3 8-3 17 0 23m16-23c-3 8-3 17 0 23" stroke="#88634f"/><circle cx="10" cy="14" r="2.8" fill="#c96b68" stroke="none"/><circle cx="27" cy="13" r="2.5" fill="#c96b68" stroke="none"/></>,
  nose: <><path fill="#edbb98" d="M14 5c10 0 16 8 16 16l6 9c1 2-1 4-3 4h-6c-4 6-11 3-11-1"/><path d="M15 5v17l-4 9m15 3c0 4-2 6-5 6"/></>,
  eye: <><path fill="#fffdf7" d="M3 24Q24 3 45 24 24 45 3 24Z"/><circle cx="24" cy="24" r="10" fill="#83b0a0" stroke="#527c70"/><circle cx="24" cy="24" r="4.4" fill="#35494b" stroke="none"/><circle cx="27" cy="21" r="2" fill="white" stroke="none"/></>,
  face: <><path fill="#efc19f" d="M12 10c-3 4-4 11-2 20 2 8 8 12 14 12s12-4 14-12c2-9 1-16-2-20-5-6-19-6-24 0Z"/><path d="M16 21h2m12 0h2m-8 1-2 7h4m-7 6q5 3 10 0"/></>,
  hair: <><path fill="#efc4a1" d="M6 28q18-5 36 0v15H6Z"/><path d="M17 7c-9 10-7 20 0 29m15-30c-8 10-6 21 0 30"/><ellipse cx="17" cy="37" rx="4" ry="5"/><ellipse cx="32" cy="37" rx="4" ry="5"/></>,
  lungs: <><path d="M24 4v15m0-4-9 10m9-10 9 10" stroke="#af8170" strokeWidth="4"/><path d="M22 8h4m-4 4h4" stroke="#f2d1bd"/><path fill="#eab0b4" d="M17 11C11 11 5 21 4 33 3 41 8 44 15 41c6-2 7-7 7-14V17c0-4-2-6-5-6Zm14 0c6 0 12 10 13 22 1 8-4 11-11 8-6-2-7-7-7-14V17c0-4 2-6 5-6Z"/><path d="M20 20l-8 8m4-4-1 10m0-6-6 6m19-14 8 8m-4-4 1 10m0-6 6 6" stroke="#be7480" strokeWidth="1.5"/><path d="M8 32q5 1 10-5m12 0q5 5 10 5" stroke="#d58e96"/></>,
  airway: <><path fill="#e6bda8" d="M20 5h8v13l13 15-6 6-11-13-11 13-6-6 13-15Z"/><path d="M20 10h8m-8 6h8M13 27l6 5m10 0 6-5"/></>,
  cough: <><path fill="#efc6a6" d="M11 8c10-5 21 0 23 10l5 7-6 2v5h-6v11H12V31C4 25 3 14 11 8Z"/><path fill="#83604e" stroke="none" d="M6 19C5 9 12 5 20 5c7 0 12 4 13 9-7-4-12-4-17-1-4 2-6 5-7 9Z"/><path d="M28 21h2m4 12 9-3m-8 8 9 1m-10 3 7 4"/><path d="M13 25q4 5 7 5" stroke="#d3a185"/></>,
  uterus: <><path fill="#eaa5ad" d="M16 17C7 8 2 13 3 20s9 8 14 3c1 11 4 15 7 17 3-2 6-6 7-17 5 5 13 4 14-3S41 8 32 17c-4-4-12-4-16 0Z"/><path d="M24 23v21M8 19h5m22 0h5"/></>,
  calendar: <><rect x="6" y="9" width="36" height="34" rx="5" fill="#edf1f3"/><path d="M15 4v10M33 4v10M6 20h36"/><path d="M17 29h14m-14 6h8"/></>,
  child: <><path fill="#9dbbc9" d="M8 44c2-9 8-13 16-13s14 4 16 13Z"/><path fill="#efc09e" d="M12 15c0-7 5-11 12-11s12 4 12 11v8c0 8-5 12-12 12s-12-4-12-12Z"/><path fill="#805746" d="M12 16c-2-7 3-13 12-13s15 6 12 13c-4-3-7-5-12-6-4 3-8 5-12 6Z" stroke="none"/><path d="M11 18c-6-2-6 7 1 7m25-7c6-2 6 7-1 7M19 21h1m8 0h1m-9 7q4 3 8 0"/></>,
  thermometer: <><path fill="#e9eef1" d="M19 29V8a5 5 0 0 1 10 0v21a9 9 0 1 1-10 0Z"/><path d="M22 9v20" stroke="#fff" strokeWidth="2"/><path d="M24 17v19" stroke="#d84046" strokeWidth="3.2"/><circle cx="24" cy="36" r="4.8" fill="#d84046" stroke="none"/><path d="M30 12h6m-6 6h4m-4 6h6" stroke="#71828a"/></>,
  tooth: <><path fill="#fffaf1" d="M24 9C13 2 6 9 8 20c1 6 4 8 5 17 1 8 6 8 8-2l3-9 3 9c2 10 7 10 8 2 1-9 4-11 5-17 2-11-5-18-16-11Z"/><path d="M15 12q9 6 18 0M12 23c4 3 7 3 10 1m4 0q5 3 10-1" stroke="#d6cbb8"/><path d="M12 14q-1 4 1 7" stroke="white" strokeWidth="2.5"/></>,
  knee: <><path fill="#eee4ce" d="M13 4h19l-1 13c0 3 6 4 5 8-1 5-8 3-12 2-4 1-11 3-12-2-1-4 5-5 4-8Z"/><path fill="#eee4ce" d="M16 32c3-2 5 0 8 0s6-2 9 0c4 4-1 6-2 12H17c-1-6-5-8-1-12Z"/></>,
  spine: <><path d="M24 3v42"/>{[8,17,26,35].map(y=><rect key={y} x="14" y={y} width="20" height="6" rx="2.5" fill="#eee2c7"/>)}</>,
  neck: <><path fill="#edc1a0" d="M15 6c1 8 2 16 0 23L4 37v7h40v-7l-11-8c-2-7-1-15 0-23"/><path d="M24 10v21m-5-16h10m-10 7h10"/></>,
  bone: <><path fill="#f0e8d5" d="M8 7c5-4 10 0 10 5l18 18c5 0 10 5 6 10-3 4-8 3-10 0-5 1-8-3-7-7L15 23c-4 1-8-2-7-7-3-2-4-6 0-9Z"/></>,
  kidney: <><path fill="#cb7779" d="M14 5C5 3 1 13 4 24c2 7 7 12 12 10 5-2 5-7 1-11-2-2-2-5 0-7 5-4 3-10-3-11Zm20 0c9-2 13 8 10 19-2 7-7 12-12 10-5-2-5-7-1-11 2-2 2-5 0-7-5-4-3-10 3-11Z"/><path d="M15 20c6 0 7 8 7 16m11-16c-6 0-7 8-7 16" stroke="#d5a070" strokeWidth="2"/><path d="M13 12q-6 3-4 12m26-12q6 3 4 12" stroke="#e7a5a4"/><path fill="#e8b49a" d="M20 36q4-3 8 0c6 7-1 9-4 9s-10-2-4-9Z"/></>,
  bladder: <><path d="M12 5c0 12 6 14 6 21M36 5c0 12-6 14-6 21"/><path fill="#edbd9e" d="M24 22C9 17 6 30 13 36c3 3 7 4 9 5v4h4v-4c2-1 6-2 9-5 7-6 4-19-11-14Z"/></>,
  thyroid: <><path d="M20 4h8v40h-8m0-30h8m-8 9h8m-8 9h8"/><path fill="#d99a86" d="M20 17C6 4 2 19 7 32c4 10 12 6 13-5h8c1 11 9 15 13 5 5-13 1-28-13-15Z"/></>,
  scale: <><rect x="5" y="8" width="38" height="34" rx="8" fill="#e9eef0"/><path fill="white" d="M13 23a11 11 0 0 1 22 0Z"/><path d="m24 23 5-8"/></>,
  battery: <><rect x="5" y="13" width="34" height="22" rx="4" fill="#ecf0e9"/><path d="M43 20v8M11 19v10m5-10v10"/></>,
  mind: <><path fill="#edc3a6" d="M12 8C20 1 35 5 39 15l5 12h-8v8h-9v9H12V31C3 25 4 15 12 8Z"/><path d="M17 18c-4-6 6-10 8-4 5-5 12 1 8 6l-8 8Z"/></>,
  brain: <><path fill="#e9a9af" d="M24 8C18 3 10 7 9 13c-6 2-8 10-4 15-2 6 3 12 9 11 2 6 8 5 10 1 2 4 8 5 10-1 6 1 11-5 9-11 4-5 2-13-4-15-1-6-9-10-15-5Z"/><path d="M24 9v31M11 13q7-2 8 4t-5 7M7 27q7-3 9 3t-2 9M18 25q5 3 6 7m13-19q-7-2-8 4t5 7m7 3q-7-3-9 3t2 9m-4-14q-5 3-6 7" stroke="#be7582" strokeWidth="1.4"/></>,
  moon: <><path fill="#f1d79b" d="M31 6C14 4 5 18 9 30c4 14 22 18 32 6C20 39 14 17 31 6Z"/><path d="M38 8v8m-4-4h8M32 23h6"/></>,
  chat: <><path fill="#dce8f0" d="M5 8h38v26H24l-12 10V34H5Z"/><path d="M13 17h22m-22 8h14"/></>,
  heart: <><path fill="#dd777b" d="M24 40C17 34 4 25 4 16 4 4 19 4 24 14 29 4 44 4 44 16c0 9-13 18-20 24Z"/><path d="M10 24h8l4-8 5 15 4-7h7"/></>,
  medical: <><rect x="6" y="6" width="36" height="36" rx="10" fill="#e3efeb"/><path d="M24 15v18M15 24h18" strokeWidth="3"/></>,
};
const shapeStrokes = {
  stomach: '#a15451',
  intestine: '#a65c4e',
  plate: '#6b7d88',
  rectum: '#a85b55',
  drop: '#9d343b',
  skin: '#a66b50',
  nose: '#98644e',
  eye: '#73645b',
  face: '#9d6a52',
  hair: '#775447',
  lungs: '#a45f68',
  airway: '#a26c5b',
  cough: '#956952',
  uterus: '#a65668',
  calendar: '#667786',
  child: '#90634e',
  thermometer: '#687983',
  tooth: '#9c9181',
  knee: '#9d9079',
  spine: '#9a886e',
  neck: '#9c6a52',
  bone: '#a0927c',
  kidney: '#8d424c',
  bladder: '#a46e57',
  thyroid: '#9e554c',
  scale: '#687b87',
  battery: '#687b69',
  mind: '#966f59',
  brain: '#a55e6c',
  moon: '#a18648',
  chat: '#607c92',
  heart: '#9a444c',
  medical: '#517f76',
};

const accents = {
  flame:<path d="M8 2c2 5-1 6-1 9-3-1-4-3-3-5C-2 11 2 18 8 18c7 0 10-8 5-12 0 3-2 4-3 4 1-4 0-6-2-8Z" fill="#e5a347"/>,
  pain:<path d="m10 1-8 9h6l-2 8 10-11h-7Z" fill="#e5a347"/>,
  up:<path d="M9 16V2m-6 6 6-6 6 6"/>,
  down:<path d="M9 2v14m-6-6 6 6 6-6"/>,
  dots:<><circle cx="4" cy="5" r="1.6" fill="currentColor"/><circle cx="13" cy="8" r="1.6" fill="currentColor"/><circle cx="7" cy="14" r="1.6" fill="currentColor"/></>,
  crack:<path d="m7 1 4 5-7 4 8 7"/>,
  fluid:<path fill="#a9d5e4" d="M9 1C6 6 2 10 2 13a7 7 0 0 0 14 0c0-3-4-7-7-12Z"/>,
  blood:<path fill="#c7464c" d="M9 1C6 6 2 10 2 13a7 7 0 0 0 14 0c0-3-4-7-7-12Z"/>,
  clock:<><circle cx="9" cy="9" r="7"/><path d="M9 4v5l4 2"/></>,
  repeat:<><path d="M3 6a7 7 0 0 1 12-1l2 3m0-6v6h-6M15 12a7 7 0 0 1-12 1l-2-3m0 6v-6h6"/></>,
  plus:<path d="M9 2v14M2 9h14"/>,
  minus:<path d="M2 9h14"/>,
  wave:<path d="M1 6q4-5 8 0t8 0M1 12q4-5 8 0t8 0"/>,
  stone:<path fill="#b89a72" d="m4 3 8-1 5 7-4 6-8 2-4-8Z"/>,
  spark:<path d="M9 1v16M1 9h16M3 3l12 12m0-12L3 15"/>,
  check:<path d="m2 9 5 5 9-10"/>,
  arrow:<path d="M2 9h14m-6-6 6 6-6 6"/>,
};
// Map every clinic topic by its exact label, so reordering does not change icons.
export const symptomIconMap = {
  'Acidity and gas':['stomach','flame'], 'Indigestion':['stomach','dots'], 'Constipation':['intestine','minus'], 'Diarrhoea':['intestine','wave'], 'Stomach pain':['stomach','pain'], 'Poor appetite':['plate','minus'], 'Acid reflux (GERD)':['stomach','up'],
  'Piles (haemorrhoids)':['rectum','dots'], 'Anal pain':['rectum','pain'], 'Bleeding':['drop','blood'], 'Itching':['skin','spark'], 'Anal fissures':['rectum','crack'], 'Fistula':['rectum','arrow'],
  'Runny nose':['nose','fluid'], 'Sneezing':['nose','spark'], 'Itchy eyes':['eye','spark'], 'Skin allergies':['skin','dots'], 'Food allergy reactions':['plate','spark'],
  'Acne':['face','dots'], 'Eczema':['skin','wave'], 'Psoriasis':['skin','crack'], 'Itchy skin':['skin','spark'], 'Hair loss':['hair','down'], 'Dandruff':['hair','dots'],
  'Cold and cough':['cough','wave'], 'Asthma':['lungs','pain'], 'Bronchitis':['airway','dots'], 'Sinusitis':['nose','pain'], 'Recurring respiratory symptoms':['lungs','repeat'],
  'Irregular periods':['calendar','repeat'], 'Period pain':['uterus','pain'], 'Premenstrual symptoms (PMS)':['calendar','pain'], 'Menopause':['uterus','clock'], 'Infertility and fertility guidance':['uterus','chat'],
  'Fever':['thermometer','up'], 'Teething concerns':['tooth','pain'], 'General child health':['child','plus'],
  'Knee pain':['knee','pain'], 'Back pain':['spine','pain'], 'Neck pain':['neck','pain'], 'Arthritis':['knee','dots'], 'Joint pain':['knee','spark'], 'Bone health concerns':['bone','check'],
  'Kidney stones':['kidney','stone'], 'Burning while passing urine':['bladder','flame'], 'Frequent urination':['bladder','repeat'], 'Urinary tract concerns':['bladder','plus'],
  'Overactive thyroid':['thyroid','up'], 'Underactive thyroid':['thyroid','down'], 'Weight changes':['scale','wave'], 'Tiredness':['battery','minus'], 'Related symptoms':['thyroid','plus'],
  'Stress':['brain','pain'], 'Anxiety':['mind','wave'], 'Depression':['mind','down'], 'Sleep difficulties':['moon','clock'], 'Irritability':['mind','spark'], 'Emotional difficulties':['heart','wave'], 'Mental health guidance':['chat','check'],
};
export default function SymptomIcon({ topic }) {
  const [shape, accent] = symptomIconMap[topic] || ['medical','plus'];
  return <svg className="condition-symptom-icon" viewBox="0 0 56 56" width="48" height="48" fill="none" stroke="#677987" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <g transform="translate(2 3)" stroke={shapeStrokes[shape] || shapeStrokes.medical}>{shapes[shape]}</g>
    {accents[accent] && <g transform="translate(37 3)"><circle cx="9" cy="9" r="10" fill="white" stroke="none"/><g strokeWidth="1.55" stroke={accent === 'plus' || accent === 'check' ? '#438671' : accent === 'fluid' || accent === 'wave' ? '#688caa' : accent === 'pain' || accent === 'flame' || accent === 'blood' || accent === 'dots' || accent === 'up' ? '#b65949' : '#687987'} color="#b65949">{accents[accent]}</g></g>}
    {accent === 'chat' && <g transform="translate(37 3)"><circle cx="9" cy="9" r="10" fill="white" stroke="none"/><path d="M2 3h14v10H9l-5 4v-4H2Z"/></g>}
  </svg>;
}

const careAreaShapes = {
  'medical-digestive': 'stomach', 'medical-piles': 'rectum',
  'medical-allergies': 'nose', 'medical-skin-hair': 'skin',
  'medical-respiratory': 'lungs', 'medical-women': 'uterus',
  'medical-children': 'child', 'medical-bones-joints': 'knee',
  'medical-urinary': 'kidney', 'medical-thyroid': 'thyroid',
  'medical-counselling': 'brain'
};
export function CareAreaIcon({ name, size = 24 }) {
  const shape = careAreaShapes[name] || 'medical';
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={shapeStrokes[shape] || shapeStrokes.medical} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{shapes[shape]}</svg>;
}
