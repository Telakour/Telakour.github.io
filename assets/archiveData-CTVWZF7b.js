import{c as h}from"./index-Cr3QeRwE.js";/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["path",{d:"m12.296 3.464 3.02 3.956",key:"qash78"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z",key:"1h7j8b"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"4lm6w1"}],["path",{d:"m6.18 5.276 3.1 3.899",key:"zjj9t3"}]],l=h("clapperboard",d);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],M=h("film",m);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],v=h("maximize",p);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],g=h("minimize",f),r="/archive/trickcal-2021/";function w(e,a,t,n){return"/past/trickcal/"+[e,a,t&&t!=="profile"&&e==="people"?t:void 0].filter(Boolean).map(i=>encodeURIComponent(i)).join("/")+(n?"?skin="+encodeURIComponent(n):"")}function k(e){if(!e.startsWith(r)||e.includes("..")||e.includes("\\"))throw new Error("Invalid archive asset");const a="https://assets.927927927.xyz/archive/trickcal-2021/media".trim();if(a&&e.startsWith(r+"media/")){if(!/^\/archive\/trickcal-2021\/media\/[a-f0-9]{24}\.(?:png|jpe?g|webp|gif|ogg|mp3|wav|mp4|webm)$/i.test(e))throw new Error("Invalid archive media");return a.replace(/\/+$/,"")+"/"+e.slice((r+"media/").length)}return`./${e.slice(1)}`}const c=new Map;async function b(e){if(!/^[\w/-]+\.json$/.test(e))throw new Error("Invalid archive data path");return c.has(e)||c.set(e,fetch(k(r+e),{cache:"no-cache"}).then(async a=>{if(!a.ok)throw new Error(`Archive: ${a.status}`);return a.json()}).catch(a=>{throw c.delete(e),a})),c.get(e)}function j(e,a,t,n){const o=a.trim().toLocaleLowerCase();return e.filter(i=>(!o||[i.id,i.name,i.nameKo,i.nameEn,...Object.values(i.names||{})].some(s=>s==null?void 0:s.toLocaleLowerCase().includes(o)))&&(t!=="playable"||!i.enemy)&&(t!=="enemy"||i.enemy||i.hasEnemyForm)&&(!n||i.tribe===n))}function z(e,a){var t;return(t=e.names)!=null&&t[a]?e.names[a]:a==="ko-KR"?e.nameKo:a==="en-US"?e.nameEn||e.id:e.name!==e.id?e.name:e.nameKo||e.id}const y={Fairy:["妖精","요정","妖精"],Furry:["兽人","수인","獣人"],Elf:["精灵","엘프","エルフ"],Spirit:["元灵","정령","精霊"],Ghost:["幽灵","유령","幽霊"],Dragon:["龙族","용족","竜族"],Witch:["魔女","마녀","魔女"],Knight:["战士","전사","戦士"],Archer:["弓手","궁수","弓使い"],Healer:["治疗师","치유사","ヒーラー"],Summoner:["召唤师","소환사","召喚士"],Thief:["盗贼","도적","盗賊"],Wizard:["魔法师","마법사","魔法使い"]};function E(e,a){var t;return e?a==="en-US"?e==="Knight"?"Warrior":e:((t=y[e])==null?void 0:t[a==="ko-KR"?1:a==="ja-JP"?2:0])||e:""}export{l as C,M as F,g as M,k as a,E as b,w as c,v as d,z as e,j as f,b as l};
