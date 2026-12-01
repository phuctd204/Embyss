/* Writes the eight place cards of the landing between <!--WORLD--> and <!--/WORLD--> in index.html.
   node game/tools/build-world.js */
const fs = require('fs'); const path = require('path');
const file = path.join(__dirname, '..', '..', 'index.html');
const S = (label, labelEn, body) => `<svg class="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" data-en-aria="${labelEn}"><rect class="a" width="320" height="180"/>${body}</svg>`;
const scenes = {
  island: S('Hoang đảo: một gò cát với cây dừa giữa biển', 'Desert island: a sand mound with a palm in the sea',
    `<circle class="l" cx="250" cy="70" r="26" opacity=".85"/><rect class="b" y="112" width="320" height="68"/><path class="w" d="M0 122 C40 116 80 128 120 122 S200 116 240 122 S300 128 320 122" /><path class="w" d="M30 146 H120 M170 156 H280" opacity=".5"/><path class="c" d="M70 124 C100 98 150 92 190 108 C216 118 232 122 250 124 Z"/><path d="M150 106 C150 86 154 70 160 56" stroke="#2a3035" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M160 56 C142 52 130 58 122 68 M160 56 C178 50 192 56 200 66 M160 56 C150 44 154 34 166 30" class="w" style="stroke:#2a3035;stroke-opacity:1;stroke-width:4;stroke-linecap:round"/>`),
  desert: S('Sa mạc: mặt trời lớn trên nền đất nứt', 'Desert: a large sun over cracked ground',
    `<circle class="l" cx="230" cy="96" r="40" opacity=".9"/><rect class="b" y="112" width="320" height="68"/><path class="c" d="M0 112 C60 96 110 112 170 108 C230 104 280 98 320 110 V118 H0 Z"/><path class="w" d="M30 132 L70 150 L60 176 M110 126 L150 146 L190 140 M220 130 L250 152 L300 160 M150 146 L140 176" opacity=".55"/>`),
  jungle: S('Rừng nhiệt đới: tán cây dày và một tia sáng', 'Jungle: a dense canopy and a shaft of light',
    `<polygon points="190,0 230,0 200,150 150,150" fill="#9fb4c2" opacity=".08"/><rect class="b" y="140" width="320" height="40"/><g class="c"><circle cx="40" cy="60" r="46"/><circle cx="110" cy="40" r="52"/><circle cx="190" cy="52" r="48"/><circle cx="264" cy="36" r="54"/><circle cx="310" cy="80" r="40"/></g><g stroke="#2a3035" stroke-width="7" stroke-linecap="round"><path d="M44 150 V80 M120 150 V70 M196 150 V76 M270 150 V70"/></g><circle class="l" cx="160" cy="158" r="3.5"/>`),
  snow: S('Núi tuyết: các đỉnh núi dưới trời lạnh', 'Snow mountain: peaks under a cold sky',
    `<path class="c" d="M0 140 L70 50 L120 110 L180 30 L250 120 L290 80 L320 120 V180 H0 Z"/><path class="w" d="M70 50 L55 76 L70 70 L85 80 Z M180 30 L160 66 L180 58 L200 70 Z" style="fill:#9fb4c2;fill-opacity:.35"/><rect class="b" y="140" width="320" height="40"/><g fill="#9fb4c2" opacity=".4"><circle cx="30" cy="30" r="2"/><circle cx="100" cy="20" r="1.6"/><circle cx="220" cy="24" r="2"/><circle cx="290" cy="40" r="1.8"/><circle cx="160" cy="80" r="1.6"/></g><circle class="l" cx="150" cy="156" r="4"/>`),
  ruins: S('Thành phố hoang: những tòa nhà đổ nát', 'Ruined city: broken buildings',
    `<path class="c" d="M20 160 V70 H60 V100 H80 V50 H130 V90 H150 V160 Z"/><path class="c" d="M190 160 V84 H220 V60 H270 V110 H300 V160 Z"/><rect class="b" y="150" width="320" height="30"/><g class="a"><rect x="30" y="86" width="10" height="14"/><rect x="92" y="62" width="10" height="14"/><rect x="108" y="110" width="10" height="14"/><rect x="232" y="76" width="10" height="14"/></g><rect class="l" x="234" y="124" width="10" height="14"/><path class="w" d="M150 160 L170 130 L190 160" opacity=".5"/>`),
  swamp: S('Đầm lầy: nước phẳng và cây khô', 'Swamp: still water and a dead tree',
    `<rect class="b" y="104" width="320" height="76"/><g fill="#9fb4c2" opacity=".1"><rect y="86" width="320" height="26"/></g><path d="M240 112 V40 M240 70 L214 48 M240 60 L268 40" stroke="#2a3035" stroke-width="6" fill="none" stroke-linecap="round"/><g stroke="#2a3035" stroke-width="3" stroke-linecap="round"><path d="M40 112 V70 M52 112 V80 M64 112 V66 M130 112 V84 M142 112 V74"/></g><path class="w" d="M20 128 H110 M130 140 H250 M60 156 H170" opacity=".5"/><circle class="l" cx="170" cy="120" r="3.5"/>`),
  canyon: S('Hẻm núi: hai vách đá và một khe sáng', 'Canyon: two walls and a gap of light',
    `<path class="c" d="M0 0 H120 L130 40 L112 70 L128 120 L110 180 H0 Z"/><path class="c" d="M320 0 H200 L190 50 L208 84 L192 130 L210 180 H320 Z"/><polygon points="130,0 190,0 176,120 142,120" fill="#ff4a1f" opacity=".18"/><rect class="b" y="150" width="320" height="30" opacity=".9"/><circle class="l" cx="160" cy="150" r="3.5"/>`),
  cave: S('Hang động: miệng hang tối với ánh lửa nhỏ', 'Cave: a dark mouth with a small fire',
    `<rect class="b" width="320" height="180"/><path class="c" d="M0 180 V70 C20 30 80 10 160 10 C240 10 300 30 320 70 V180 H250 C246 120 220 90 160 90 C100 90 74 120 70 180 Z"/><path class="a" d="M70 180 C74 120 100 90 160 90 C220 90 246 120 250 180 Z"/><g class="c"><path d="M120 10 L128 42 L136 10 Z"/><path d="M180 10 L188 34 L196 10 Z"/><path d="M60 40 L66 64 L74 36 Z"/></g><circle class="l" cx="160" cy="160" r="6"/><circle class="l" cx="160" cy="160" r="14" opacity=".2"/>`)
};
const items = [
  ['island', 'Hoang đảo', 'Desert island', 'Cá, dừa và gỗ trôi dạt. Bão có thể đến bất cứ lúc nào.', 'Fish, coconuts and driftwood. A storm can arrive at any time.'],
  ['desert', 'Sa mạc', 'Desert', 'Nước khan hiếm, nắng gắt và đêm lạnh.', 'Water is scarce, the sun is harsh and the nights are cold.'],
  ['jungle', 'Rừng nhiệt đới', 'Jungle', 'Nhiều thức ăn, nhiều thú dữ và bệnh sốt.', 'Plenty of food, plenty of predators and fever.'],
  ['snow', 'Núi tuyết', 'Snow mountain', 'Ít thức ăn, và ngọn lửa quyết định ai sống.', 'Little food, and a fire decides who lives.'],
  ['ruins', 'Thành phố hoang', 'Ruined city', 'Nhiều phế liệu và đồ hộp, nhưng không ít kẻ khác cũng tìm chúng.', 'Scrap and canned food, and other people looking for both.'],
  ['swamp', 'Đầm lầy', 'Swamp', 'Nước ở khắp nơi, nhưng ít cái uống được.', 'Water everywhere, little of it fit to drink.'],
  ['canyon', 'Hẻm núi', 'Canyon', 'Đá và bóng râm, hiếm nước, dễ có lũ quét.', 'Stone and shade, rare water, flash floods.'],
  ['cave', 'Hang động', 'Cave system', 'Bóng tối, ít thức ăn, nhiều thứ đang chờ được tìm thấy.', 'Darkness, little food, much waiting to be found.']
];
const html = items.map(([id, vi, en, pvi, pen]) => `<article class="card card--row card--open span-3">
          <div class="panel">${scenes[id]}</div>
          <h3 data-en="${en}">${vi}</h3>
          <p data-en="${pen}">${pvi}</p>
        </article>`).join('\n        ');
let src = fs.readFileSync(file, 'utf8');
src = src.replace(/<!--WORLD-->[\s\S]*?<!--\/WORLD-->/, '<!--WORLD-->\n        ' + html + '\n        <!--/WORLD-->');
fs.writeFileSync(file, src);
console.log('world cards written:', items.length);
