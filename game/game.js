'use strict';

/* ============================================================
   طوب ودَم — الحتة الأولى من اللعبة
   ------------------------------------------------------------
   كل حاجة في الملف ده. الترتيب:
   ١) الإعدادات (سرعة / صعوبة / ألوان)
   ٢) الكلام (كل الجُمل هنا)
   ٣) الدنيا (الرملة والحيطان والشمس)
   ٤) الناس (العبد / الحارس / القائد / الوزير)
   ٥) حالات اللعب (عبد ← مأمورية ← ملك ← الوزير)
   ٦) التحكم
   ٧) اللوب
   ============================================================ */


/* ============================================================
   ١) الإعدادات
   ============================================================ */

const SETTINGS = {
  // ---------- السرعة ----------
  playerSpeed: 3.4,        // سرعة مشيك
  cameraHeight: 7.0,       // ارتفاع الكاميرا
  cameraBack: 9.8,         // بعد الكاميرا وراك

  // ---------- الصعوبة ----------
  difficulty: 1,           // 1 = عادي | 1.5 = صعب | 0.7 = سهل
  bricksNeeded: 6,         // كام طوبة تخلص بيهم الشغل
  playerHp: 100,
  strikeDamage: 34,        // الضربة الواحدة
  enemyHitEvery: 1.5,      // كل قد إيه العدو بيضرب
  idleLimit: 2.5,          // توقف كام ثانية قبل ما الحارس يزهق وييجي يضربك
  stickEvery: 1.0,         // كل قد إيه العصاية بتنزل
  stickDamage: 6,          // الضربة بتاخد كام من صحتك

  // ---------- الكلام ----------
  lineGap: 0.7,            // ثانية سكوت بين كل جملة واللي بعدها
  maxQueued: 3,            // أقصى عدد جمل مستنية في الطابور
  micMaxSeconds: 8,        // لو سكت أكتر من كده المايك بيقفل لوحده

  // ---------- الألوان ----------
  colors: {
    sky: 0xa9c3d6,
    sand: 0xc09655,
    mudbrick: 0xa86f3c,
    stone: 0xa89c88,
    skin: 0xe3a76f,        // لون الجلد
    player: 0xc9603c,      // هدومك
    guard: 0x2f4470,       // هدوم الحارس
    commander: 0x9b2f2f,   // هدوم القائد
    vizier: 0x5b2a86,      // هدوم الوزير
    brick: 0xc0392b,
    gold: 0xf2c14e,
  },
};


/* ============================================================
   ٢) الكلام — هنا بتحط جُمل جديدة
   ============================================================ */

const LINES = {
  guard: [
    'شيل الطوب يا ابن الكلب... أقصد يا ابن الحاج.',
    'إنت بتبصلي ليه؟ الطوب مش عاجبك؟',
    'شغلك ده مش محتاج عقل، عشان كده إنت مناسب جدًا.',
    'الطوب ده هيبقى هرم. إنت مش هتشوفه.',
    'سؤال بجد: إنت ليه لسه عايش؟',
    'كمل كمل، إنت بتعمل حاجة مهمة. مش للدنيا، بس مهمة.',
    'امبارح كنت بتشكي من ضهرك. النهاردة ضهرك مش بتاعك.',
    'لو اشتغلت كويس ممكن نبقى نأكلك.',
    'أنا بحبك والله... بحبك موت. بس متكلمش.',
    'إنت مش عبد، إنت عبد ومبتفهمش. فرق كبير.',
    'شيل تاني. أنا مش بتكلم، أنا بوجه.',
  ],
  commander: [
    'مين ده؟ العبد اللي اتكلم؟',
    'متعرفش مين أنا؟ أنا اللي بيقول للناس إنت مين.',
    'اتكلم تاني، وأنا أوريك يعني إيه سؤال.',
  ],
  player: [
    'شيل الطوب يا حبيبي. أنا كنت مكانك... وأسوأ.',
    'إنت بتتعب عشان أنا أرتاح. دي حكمة قديمة.',
    'متزعلش، أنا اتظلمت قبلك. وطلعت فوق. إنت كمان ممكن... متبقاش.',
    'الطوب مش تقيل. اللي تقيل إنك تفتكر إنك إنسان.',
    'شكرًا على مجهودك. مش هقولها تاني.',
    'إنت شايف الهرم ده؟ أنا شفته. إنت هتشيله.',
  ],
  vizier: [
    'إنت فاكر إنك ملك؟ أنا اللي مسحتك على العرش.',
    'الملك بيحكم، وأنا بحكم الملك. فهمت ولا أشرحلك بالطوب؟',
    'كل اللي تحتك ملكك. وكل اللي فوقك... أنا.',
    'قعدتك حلوة؟ أنا اللي جبتها. وأنا اللي هشيلها.',
  ],
  slaves: [
    'أيوه يا مولاي.',
    'حاضر يا مولاي.',
    'من عنيا يا مولاي.',
  ],
};

// جُمل اتسجلت بعد كده: شتائم الحارس وردود الزحمة
LINES.guard.push(
  'يلا يا ابن الكلب، اتحرك.',
  'إنت يا ابن الوسخ، الطوب مش هيشيل نفسه.',
  'اسكت يا ولد يا وسخ.',
  'إنت أوسخ حاجة في الحوش ده.',
  'يا صرصار، يا ابن الصرصار.',
  'بقى ده شغل؟ ده شغل كلب.',
  'إنت مش عبد، إنت مصيبة.',
  'امشي يا حيوان، امشي.',
  'ولد زي الزفت.',
  'إيدك يا قذارة.',
  'مفيش فيك حاجة تنفع، ولا حتى الشكل.',
  'شكل منظرك بيوجع قلبي.',
);
// الحارس لما ياخد طعنة وهو باصص لك
LINES.guardHit = [
  'إنت يا عم بتعمل إيه؟',
  'إيه ده؟ إنت بتهزر معايا؟',
];
// الزحمة وهي شايفة الحارس واقع
LINES.crowdShock = [
  'إيه ده؟! إيه اللي بيحصل ده؟',
  'يا نهار اسود، ده عمل إيه؟',
  'لا لا لا، ده كلام تاني.',
  'شوفوا العبد بيعمل إيه.',
  'سيبه، ده مجنون.',
  'أنا مش شايف حاجة. أنت شوفت حاجة؟',
];

// العبد الجديد: بيتوسل أول ما يدخل
LINES.slavesBeg = [
  'معلش يا مولاي... أنا لسه جاي. والله لسه جاي.',
  'أنا كنت في السوق. كنت بشتري بصل. بصل وبس.',
  'أنا عندي عيلة. مش فاكر أسماءهم، بس عندي.',
  'أنا ممكن أفيدك. أنا بعرف أقرأ. تقريبًا. بحروف.',
  'أنا مش زي اللي كان هنا. أنا أسوأ، بس أسرع.',
  'متبصليش كده. أنا مبسوط. أنا مبسوط جدًا إني هنا.',
  'أنا آسف على كل حاجة عملتها. وأنا لسه معملتهاش.',
];
// وهو شايل: بيكمل كلام وهو بيمشي
LINES.slavesOut = [
  'أنا شايل. أنا شايل! بص، أنا شايل.',
  'مش مهم الطوب. المهم إني مبسوط. أنا مبسوط؟',
  'الحيطة دي عالية. أنا مش عالي. إحنا مش متفقين.',
  'أنا لو مت، مين هيشيل الباقي؟',
  'شكرًا على الفرصة. بجد. أول فرصة في حياتي.',
  'أنا بحب الشغل ده أكتر من أهلي. مش صعب، أهلي بعيدين.',
];
LINES.slaves.push(
  'أنا مش بفهم، بس أنا موافق.',
  'تمام يا مولاي. الطوب مش هيمشي لوحده.',
  'الله يطول في عمرك... أو ما يطولش، مش مشكلتي.'
);
LINES.vizier.push(
  'أنا مش بحب الدم. بس مش بعدد عليه.',
  'الملك الجديد بيبدأ دايمًا بحماس. وبينتهي دايمًا بالطوب.',
  'إنت لسه مبتدئ. أنا بقالي سنين ببتدي.',
  'خد راحتك في العرش. أنا هقعد جانبك. دايماً جانبك.'
);

// بيختار جملة مسجّلة بس — عشان مفيش سطر بيطلع ساكت
function pickVoiced(list, fallback) {
  const ok = (list || []).filter(function (t) { return !!VOICE[t]; });
  if (ok.length) return pickLine(ok);
  if (fallback) return pickVoiced(fallback);
  return null;
}

// اختيار جملة من غير تكرار اللي فاتت
function pickLine(list) {
  if (list.length === 1) return list[0];
  let line = list[Math.floor(Math.random() * list.length)];
  if (line === pickLine.last) line = list[(list.indexOf(line) + 1) % list.length];
  pickLine.last = line;
  return line;
}
pickLine.last = null;


/* ============================================================
   ٣) الدنيا
   ============================================================ */

const C = SETTINGS.colors;
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

// وضع خفيف للتليفونات الضعيفة أو للتجربة: ?low=1
const LOW = /low=1/.test(location.search);
if (LOW) {
  renderer.shadowMap.enabled = false;
  renderer.setPixelRatio(1);
}

// خامات بسيطة مرسومة بالكود: رمل، طوب لِبِن، بياض، حجر
// (كانفس صغير ١٢٨×١٢٨ وبيتكرر — مش صور ومش تحميل من النت)
function makeTex(kind, rx, ry) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g2 = c.getContext('2d');
  let seed = 7;
  const rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

  if (kind === 'sand') {
    g2.fillStyle = '#c09655';
    g2.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) {
      const a = 0.05 + rnd() * 0.09;
      g2.fillStyle = rnd() > 0.5 ? 'rgba(255,232,190,' + a + ')' : 'rgba(120,86,44,' + a + ')';
      g2.fillRect(rnd() * 128, rnd() * 128, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  } else if (kind === 'brick') {
    g2.fillStyle = '#a9713f';
    g2.fillRect(0, 0, 128, 128);
    for (let row = 0; row < 8; row++) {
      const y = row * 16;
      const off = (row % 2) * 16;
      for (let col = -1; col < 5; col++) {
        const x = col * 32 + off;
        g2.fillStyle = 'rgba(0,0,0,.10)';
        g2.fillRect(x, y, 31, 15);
        g2.fillStyle = 'rgba(255,220,170,.06)';
        g2.fillRect(x + 1, y + 1, 29, 2);
        if (rnd() > 0.86) { g2.fillStyle = 'rgba(60,38,18,.55)'; g2.fillRect(x + 4, y + 3, 12, 10); }
      }
      g2.fillStyle = 'rgba(120,84,48,.55)';
      g2.fillRect(0, y + 15, 128, 1);
    }
  } else if (kind === 'plaster') {
    g2.fillStyle = '#f3ddb8';
    g2.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 260; i++) {
      g2.fillStyle = 'rgba(180,150,110,' + (0.04 + rnd() * 0.06) + ')';
      g2.fillRect(rnd() * 128, rnd() * 128, 2 + rnd() * 5, 1 + rnd() * 3);
    }
  } else {
    g2.fillStyle = '#a89c88';
    g2.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 420; i++) {
      g2.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(60,50,40,.07)';
      g2.fillRect(rnd() * 128, rnd() * 128, 2, 2);
    }
  }

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx || 1, ry || 1);
  return t;
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(C.sky);
scene.fog = new THREE.Fog(0xd6bb92, 30, 95);

const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 200);

// شمس
const sun = new THREE.DirectionalLight(0xffcf9b, 1.12);
sun.position.set(9, 16, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
sun.shadow.camera.left = -22;
sun.shadow.camera.right = 22;
sun.shadow.camera.top = 22;
sun.shadow.camera.bottom = -22;
scene.add(sun);

scene.add(new THREE.HemisphereLight(0x9dbfe8, 0x7a5730, 0.58));
scene.add(new THREE.AmbientLight(0xffc98a, 0.18));

// الأرض
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 140),
  new THREE.MeshStandardMaterial({ color: 0xffffff, map: makeTex('sand', 26, 26), roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// حيطة الطوب اللي بتتبني
const wallGroup = new THREE.Group();
scene.add(wallGroup);

// كل حاجة صلدة اللاعب مابيعديهاش: صناديق (نص عرض، نص عمق)
const SOLIDS = [];
function solid(x, z, w, d) { SOLIDS.push({ x: x, z: z, hw: w / 2, hd: d / 2 }); }

// حيطان الساحة
function addWall(x, z, w, d, h) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: 0xffffff, map: makeTex('brick', Math.max(2, w / 2), Math.max(2, h / 2)), roughness: .95 })
  );
  m.position.set(x, h / 2, z);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  solid(x, z, w, d);
  return m;
}
addWall(0, -18, 40, 1.2, 3.4);
addWall(-19, 0, 1.2, 40, 4.5);
addWall(19, 0, 1.2, 40, 4.5);

// عواميد
for (let i = -2; i <= 2; i++) {
  const col = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.65, 6, 10),
    new THREE.MeshStandardMaterial({ color: C.stone, roughness: .9 })
  );
  col.position.set(i * 7.5, 3, -16.5);
  col.castShadow = true;
  scene.add(col);
  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.4, 1.7),
    new THREE.MeshStandardMaterial({ color: C.stone })
  );
  cap.position.set(i * 7.5, 6.1, -16.5);
  cap.castShadow = true;
  scene.add(cap);
}


/* ============================================================
   ٤) المدينة — القصر والساحة، السور والباب، شارع السوق
   كل حاجة صناديق وأسطوانات بسيطة: نفس لغة اللعبة البلكية.
   ============================================================ */

const city = new THREE.Group();
scene.add(city);

// مادة مسطحة بلون واحد
function cityMat(color) {
  return new THREE.MeshStandardMaterial({ color: color, roughness: .96, flatShading: true });
}
const MAT_MUD = cityMat(0xa9713f);      // طوب لِبِن
const MAT_MUD_DARK = cityMat(0x8c5a31);
const MAT_PLASTER = cityMat(0xf3ddb8);  // بياض القصر
const MAT_STONE = cityMat(0xa89c88);
const MAT_WOOD = cityMat(0x6b4423);
const MAT_CLOTH = [cityMat(0xb8342a), cityMat(0x2f6b4f), cityMat(0xc99a3f), cityMat(0x35507a)];

// صندوق جاهز
function box(w, h, d, mat, x, y, z, ry) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if (ry) m.rotation.y = ry;
  m.castShadow = true;
  m.receiveShadow = true;
  city.add(m);
  return m;
}

/* ---------- أرضية الساحة: بلاط مختلف عن الرمل ---------- */
const court = new THREE.Mesh(
  new THREE.BoxGeometry(38, 0.12, 34),
  new THREE.MeshStandardMaterial({ color: 0xd8b27a, map: makeTex('sand', 9, 8), roughness: .95 })
);
court.position.set(0, 0.07, -1);
court.receiveShadow = true;
city.add(court);

/* ---------- السور والباب ---------- */
const WALL_H = 4.5;
// حافة السور من فوق: شريط أغمق بيدّي السماك
box(40, 0.35, 1.5, MAT_MUD_DARK, 0, 3.55, -18);
box(1.5, 0.35, 40, MAT_MUD_DARK, -19, 3.55, 0);
box(1.5, 0.35, 40, MAT_MUD_DARK, 19, 3.55, 0);
// السور الأمامي فيه فتحة الباب في النص
box(14, WALL_H, 1.2, MAT_MUD, -11, WALL_H / 2, 18);
box(14, WALL_H, 1.2, MAT_MUD, 11, WALL_H / 2, 18);
// برجين على جنب الباب
box(2.6, 7.2, 2.6, MAT_MUD_DARK, -4.6, 3.6, 18);
box(2.6, 7.2, 2.6, MAT_MUD_DARK, 4.6, 3.6, 18);
// عتب الباب
box(12, 1.1, 1.6, MAT_MUD_DARK, 0, 6.4, 18);
box(9.4, 0.5, 1.9, MAT_WOOD, 0, 5.6, 18);
// دبابيس/زخرفة على العتب
for (let i = -2; i <= 2; i++) box(0.5, 0.5, 1.9, MAT_STONE, i * 1.9, 6.4, 18);

/* ---------- القصر في آخر الساحة ---------- */
// منصة عالية ودرج
box(26, 1.4, 12, MAT_PLASTER, 0, 0.7, -26);
solid(0, -26, 26, 12);
// درج نازل من المنصة على الأرض: كل درجة أوطى وأوسع من اللي قبلها
for (let i = 0; i < 4; i++) {
  const h = 1.4 - (i + 1) * 0.34;
  box(13 + i * 0.9, h, 1.1, MAT_STONE, 0, h / 2, -19.6 + i * 1.1);
}
// صالة العرش: حيطة ورا + جناب + سقف
box(24, 6.4, 1.4, MAT_PLASTER, 0, 4.3, -31.4);
box(1.4, 6.4, 10, MAT_PLASTER, -11.3, 4.3, -26.5);
box(1.4, 6.4, 10, MAT_PLASTER, 11.3, 4.3, -26.5);
box(25, 0.9, 12, MAT_MUD_DARK, 0, 7.8, -26);
// شريط دهب على وش القصر
box(24, 0.45, 0.5, cityMat(0xd6a85a), 0, 6.2, -31.2);
box(1.6, 6.5, 0.5, cityMat(0xd6a85a), -8.2, 4.3, -31.2);
box(1.6, 6.5, 0.5, cityMat(0xd6a85a), 8.2, 4.3, -31.2);
// باب القصر: فتحة ببابين خشب
box(4.6, 5.2, 0.6, cityMat(0x8a5c2e), 0, 3.9, -30.6);
box(0.4, 5.2, 0.8, MAT_STONE, -2.4, 3.9, -30.4);
box(0.4, 5.2, 0.8, MAT_STONE, 2.4, 3.9, -30.4);
// عواميد القصر قدّامه
for (let i = -3; i <= 3; i++) {
  if (i === 0) continue;
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 5.4, 8), MAT_STONE);
  col.position.set(i * 3.4, 2.7, -21.4);
  col.castShadow = true;
  city.add(col);
  box(1.2, 0.4, 1.2, MAT_STONE, i * 3.4, 5.5, -21.4);
}
// علمين على الباب
[-7.6, 7.6].forEach(function (x) {
  box(0.22, 5.4, 0.22, MAT_WOOD, x, 2.7, -21);
  box(2.4, 1.5, 0.12, MAT_CLOTH[0], x + 1.2, 4.6, -21);
});

/* ---------- شارع السوق على اليمين ---------- */
const stallXs = [5.4, 8.8];
stallXs.forEach(function (x, k) {
  const z = 0.5 + k * 4.2;
  // أربع قوائم
  [[-1.1, -0.9], [1.1, -0.9], [-1.1, 0.9], [1.1, 0.9]].forEach(function (p) {
    box(0.16, 2.4, 0.16, MAT_WOOD, x + p[0], 1.2, z + p[1]);
  });
  // مظلة ملوّنة
  box(2.7, 0.14, 2.1, MAT_CLOTH[k % MAT_CLOTH.length], x, 2.42, z, 0.06);
  // طبلية
  box(2.2, 0.16, 1.4, MAT_WOOD, x, 0.85, z);
  // بضايع: جرار وسلال
  box(0.5, 0.5, 0.5, MAT_MUD_DARK, x - 0.6, 1.18, z);
  box(0.5, 0.5, 0.5, MAT_MUD_DARK, x + 0.55, 1.18, z + 0.2);
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.7, 8), cityMat(0x8d5a2b));
  jar.position.set(x, 1.3, z - 0.4);
  jar.castShadow = true;
  city.add(jar);
  solid(x, z, 2.6, 2.0);
});

// صف سوق تاني على الشمال — عشان الشارع يبقى شارع مش صف واحد
[[-5.4, 1.5], [-8.4, 6.2]].forEach(function (p, k) {
  box(0.16, 2.4, 0.16, MAT_WOOD, p[0] - 1.1, 1.2, p[1] - 0.9);
  box(0.16, 2.4, 0.16, MAT_WOOD, p[0] + 1.1, 1.2, p[1] - 0.9);
  box(0.16, 2.4, 0.16, MAT_WOOD, p[0] - 1.1, 1.2, p[1] + 0.9);
  box(0.16, 2.4, 0.16, MAT_WOOD, p[0] + 1.1, 1.2, p[1] + 0.9);
  box(2.7, 0.14, 2.1, MAT_CLOTH[(k + 2) % MAT_CLOTH.length], p[0], 2.42, p[1], 0.06);
  box(2.2, 0.16, 1.4, MAT_WOOD, p[0], 0.85, p[1]);
  box(0.5, 0.5, 0.5, MAT_MUD_DARK, p[0] - 0.5, 1.18, p[1]);
  box(0.5, 0.5, 0.5, MAT_MUD_DARK, p[0] + 0.6, 1.18, p[1] + 0.2);
  solid(p[0], p[1], 2.6, 2.0);
});

/* ---------- الأرض معمورة: حصى، قش، سلال، جرة ميه، حبل، آثار أقدام ---------- */
const litter = new THREE.Group();
scene.add(litter);

function scatter(n, make) {
  let seed = 21;
  const rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < n; i++) {
    const x = -17 + rnd() * 34;
    const z = -15 + rnd() * 31;
    make(x, z, rnd);
  }
}

// حصى
scatter(26, function (x, z, rnd) {
  const st = new THREE.Mesh(
    new THREE.BoxGeometry(0.16 + rnd() * 0.22, 0.12 + rnd() * 0.1, 0.16 + rnd() * 0.2),
    cityMat(0x9a8a72)
  );
  st.position.set(x, 0.12, z);
  st.rotation.y = rnd() * 3;
  st.castShadow = true;
  litter.add(st);
});

// قش وقطع خشب ملقية
scatter(16, function (x, z, rnd) {
  const st = new THREE.Mesh(
    new THREE.BoxGeometry(0.7 + rnd() * 0.7, 0.05, 0.09),
    cityMat(0xb99b5e)
  );
  st.position.set(x, 0.1, z);
  st.rotation.y = rnd() * 3;
  st.castShadow = true;
  litter.add(st);
});

// بقع رمل بلون تاني
scatter(9, function (x, z, rnd) {
  const patch = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2 + rnd() * 1.6, 1.2 + rnd() * 1.6, 0.04, 9),
    cityMat(0xcda769)
  );
  patch.position.set(x, 0.09, z);
  patch.receiveShadow = true;
  litter.add(patch);
});

// سلال
[[-3.2, 6.4], [4.6, -2.2], [-8.5, -6.5], [11.2, 6.8]].forEach(function (q) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.44, 9), cityMat(0xb08348));
  b.position.set(q[0], 0.22, q[1]);
  b.castShadow = true;
  litter.add(b);
});

// جرة ميه كبيرة
const bigJar = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.46, 0.9, 10), cityMat(0x8d5a2b));
bigJar.position.set(-5.8, 0.45, 9.4);
bigJar.castShadow = true;
litter.add(bigJar);

// حبل ملفوف
const rope = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 6, 14), cityMat(0xa98a55));
rope.position.set(7.4, 0.09, -6.4);
rope.rotation.x = Math.PI / 2;
litter.add(rope);

// آثار أقدام على مسار الشغل
for (let i = 0; i < 14; i++) {
  const f = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.26), cityMat(0xa8834b));
  f.position.set(-0.4 + (i % 2) * 0.34, 0.1, 6 - i * 0.55);
  f.rotation.y = 0.1;
  litter.add(f);
}

/* ---------- معبد: بوابتين، عتب، وباب ---------- */
box(3.4, 9.2, 3.4, MAT_MUD_DARK, -17.2, 4.6, 6.4);
box(3.4, 9.2, 3.4, MAT_MUD_DARK, -17.2, 4.6, -1.2);
box(3.6, 1.6, 11, MAT_MUD, -17.2, 9.6, 2.6);
box(0.7, 5.6, 5.4, MAT_WOOD, -15.9, 2.8, 2.6);
box(0.5, 1.2, 5.8, cityMat(0xd6a85a), -15.8, 6.1, 2.6);
solid(-17.2, 6.4, 3.4, 3.4);
solid(-17.2, -1.2, 3.4, 3.4);
[-1.6, 6.8].forEach(function (z) {
  const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 4.2, 4), MAT_STONE);
  ob.position.set(-14.2, 2.1, z);
  ob.castShadow = true;
  city.add(ob);
});

/* ---------- بيوت لِبِن على الشمال (خلفية المدينة) ---------- */
[[-15, -4, 5, 4.2, 6], [-15.5, 11, 4.4, 3.6, 5], [-16, -11, 5.6, 4.6, 6.5],
 [13, 13, 4.6, 3.8, 5], [16, 4, 4, 3.4, 4.6], [-11, 14.5, 5, 4, 4.2]].forEach(function (h) {
  box(h[2], h[3], h[4], MAT_MUD, h[0], h[3] / 2, h[1]);
  solid(h[0], h[1], h[2], h[4]);
  // سطوح مختلفة عشان تبان بيوت مش بلوك واحد
  box(h[2] * 0.7, 0.5, h[4] * 0.7, MAT_MUD_DARK, h[0], h[3] + 0.2, h[1]);
  // شباك صغير
  box(0.9, 1.1, 0.2, MAT_WOOD, h[0] + 0.9, h[3] * 0.62, h[1] + h[4] / 2);
});


// هرم بعيد
const pyramid = new THREE.Mesh(
  new THREE.ConeGeometry(26, 23, 4),
  new THREE.MeshStandardMaterial({ color: 0xc9ab7c, roughness: 1 })
);
// جبال بعيدة في الخلف — سيلويت بسيط يقفل الأفق
[
  [-70, -120, 26, 16],
  [-6, -134, 34, 20],
  [62, -122, 22, 14],
].forEach(function (m) {
  const hill = new THREE.Mesh(
    new THREE.ConeGeometry(m[2], m[3], 4),
    new THREE.MeshStandardMaterial({ color: 0x9a7a52, roughness: 1, flatShading: true })
  );
  hill.position.set(m[0], m[3] / 2 - 1, m[1]);
  hill.rotation.y = Math.PI / 4;
  scene.add(hill);
});

pyramid.position.set(-30, 11, -92);
pyramid.rotation.y = Math.PI / 4 + 0.35;
scene.add(pyramid);

// وش تاني أغمق شوية عشان الهرم يبان له جسم مش مثلث مسطح
const pyramidShade = new THREE.Mesh(
  new THREE.ConeGeometry(26.2, 22.8, 4),
  new THREE.MeshStandardMaterial({ color: 0x9c8258, roughness: 1, transparent: true, opacity: 0.55, side: THREE.BackSide })
);
pyramidShade.position.copy(pyramid.position);
pyramidShade.rotation.y = pyramid.rotation.y;
scene.add(pyramidShade);

// هرمين صغيرين جنبه (زي الجيزة) — بيدّوا إحساس بالمسافة
[[-30, -96, 12, 10], [-2, -104, 9, 7]].forEach(function (q) {
  const m = new THREE.Mesh(
    new THREE.ConeGeometry(q[2], q[3], 4),
    new THREE.MeshStandardMaterial({ color: 0xc2a679, roughness: 1 })
  );
  m.position.set(q[0], q[3] / 2 - 1, q[1]);
  m.rotation.y = Math.PI / 4 + 0.3;
  scene.add(m);
});

// مسلة
const obelisk = new THREE.Mesh(
  new THREE.CylinderGeometry(0.5, 0.9, 7, 4),
  new THREE.MeshStandardMaterial({ color: C.stone, roughness: .85 })
);
obelisk.position.set(11, 3.5, -14);
obelisk.castShadow = true;
scene.add(obelisk);


/* ============================================================
   ٤) الناس
   ============================================================ */

function makePerson(opts) {
  const g = new THREE.Group();
  const skin = opts.headColor || C.skin;
  // كل حاجة مسطحة وبسيطة: صناديق، ووش بعينين وبق، وشعر
  const flat = (color) => new THREE.MeshStandardMaterial({
    color: color, roughness: .95, metalness: 0, flatShading: true
  });
  const skinMat = flat(skin);
  const clothMat = flat(opts.color);
  const hairMat = flat(opts.hair || 0x241610);
  const darkMat = flat(0x1b1b1b);

  const limbs = { legs: [], arms: [] };

  // رجلين: كل رجل ليها مفصل من فوق عشان تمشي
  [-1, 1].forEach((side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.16, 0.52, 0);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.26), clothMat);
    leg.position.y = -0.26;
    leg.castShadow = true;
    hip.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.34), darkMat);
    foot.position.set(0, -0.52, 0.04);
    hip.add(foot);
    g.add(hip);
    limbs.legs.push(hip);
  });

  // جسم
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.62, 0.34), clothMat);
  torso.position.y = 0.83;
  torso.castShadow = true;
  g.add(torso);

  // رقبة
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.2), skinMat);
  neck.position.y = 1.12;
  g.add(neck);

  // دراعين: مفصل من الكتف، وكف في الآخر
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Group();
    // الكتف لازق في الجسم: مفيش فراغ بين الدراع والجسم
    shoulder.position.set(side * 0.36, 1.1, 0);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.24), skinMat);
    arm.position.y = -0.24;
    arm.castShadow = true;
    shoulder.add(arm);
    // كف من نفس لون الدراع بالظبط
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.17, 0.24), skinMat);
    hand.position.y = -0.6;
    shoulder.add(hand);
    g.add(shoulder);
    limbs.arms.push(shoulder);
  });

  // راس
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.48, 0.48), skinMat);
  head.position.y = 1.38;
  head.castShadow = true;
  g.add(head);

  // شعر
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.17, 0.52), hairMat);
  hair.position.y = 1.6;
  g.add(hair);

  // غطاء راس حسب الدور: الحارس عصابة، الوزير تاج طويل، العبد شعره وبس
  if (opts.head === 'guard') {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 0.54), flat(0x2f4470));
    band.position.y = 1.57;
    g.add(band);
    const flapL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.2), flat(0x2f4470));
    flapL.position.set(-0.27, 1.42, 0.06);
    g.add(flapL);
    const flapR = flapL.clone();
    flapR.position.x = 0.27;
    g.add(flapR);
  } else if (opts.head === 'vizier') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.42, 8), flat(0x3b1f5e));
    cap.position.y = 1.78;
    g.add(cap);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.1), flat(0xd6a85a));
    tip.position.y = 2.02;
    g.add(tip);
  } else {
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.08), hairMat);
    fringe.position.set(0, 1.55, 0.25);
    g.add(fringe);
  }

  // وش: بياض عين وسوادها، مناخير، وبق
  const whiteMat = flat(0xf7f0e2);
  const mouthMat = flat(0x5e2a20);
  [-1, 1].forEach((side) => {
    const white = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.03), whiteMat);
    white.position.set(side * 0.13, 1.45, 0.252);
    g.add(white);
    const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.08, 0.03), darkMat);
    pupil.position.set(side * 0.13, 1.44, 0.268);
    g.add(pupil);
  });
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.09), flat(0xd79a63));
  nose.position.set(0, 1.37, 0.27);
  g.add(nose);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.05, 0.03), mouthMat);
  mouth.position.set(0, 1.27, 0.262);
  g.add(mouth);

  if (opts.crown) {
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.34, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: C.gold, metalness: .3, roughness: .55, flatShading: true })
    );
    crown.position.y = 1.76;
    g.add(crown);
    g.userData.crown = crown;
  }

  if (opts.stick) {
    // العصا ماسكة في الكف: بنحطها جوه مفصل الدراع نفسه عشان تتحرك معاه
    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.065, 1.15, 7),
      new THREE.MeshStandardMaterial({ color: 0x7a4a22, roughness: 1, flatShading: true })
    );
    stick.position.set(0, -0.62, 0.16);
    stick.rotation.x = -1.15;
    stick.castShadow = true;
    limbs.arms[1].add(stick);
    // حلقة غامقة عند المقبض عشان العصا تبان خشب ممسوك
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.17, 7),
      new THREE.MeshStandardMaterial({ color: 0x3f2612, roughness: 1, flatShading: true })
    );
    grip.position.y = -0.44;
    stick.add(grip);
    g.userData.stick = stick;
  }

  g.userData.limbs = limbs;
  g.userData.height = 1.62;
  if (opts.bodyH && opts.bodyH !== 1.15) g.scale.setScalar(opts.bodyH / 1.15);
  return g;
}

// نقاط الحارس بيلف عليها في الساحة
const GUARD_WAYPOINTS = [[-3.2, 3.4], [3.6, -1.4], [-4.4, -5.2], [2.2, 5.4]];

// بيقلب العصا: بترفع وبعدين تنزل على الضهر
function swingStick(person) {
  const stick = person.userData.stick;
  if (!stick) return;
  stick.rotation.x = -1.1;
  setTimeout(function () { stick.rotation.x = 0.55; }, 130);
  setTimeout(function () { stick.rotation.x = 0; }, 330);
}

// مشية بسيطة: بنلف الرجلين والدراعين حوالين المفصل
function animateWalk(person, moving, t) {
  const limbs = person.userData.limbs;
  if (!limbs) return;
  const swing = moving ? 0.55 : 0;
  const s1 = Math.sin(t) * swing;
  limbs.legs[0].rotation.x = s1;
  limbs.legs[1].rotation.x = -s1;
  limbs.arms[0].rotation.x = -s1 * 0.75;
  limbs.arms[1].rotation.x = s1 * 0.75;
}

const player = makePerson({ color: C.player, bodyH: 1.15 });
player.position.set(0, 0, 4.2);
scene.add(player);

// طوبة محمولة على الراس
const carriedBrick = new THREE.Mesh(
  new THREE.BoxGeometry(0.5, 0.26, 0.34),
  new THREE.MeshStandardMaterial({ color: C.brick, roughness: .95 })
);
carriedBrick.position.y = 1.72;
carriedBrick.visible = false;
carriedBrick.castShadow = true;
player.add(carriedBrick);

// الحارس
const guard = makePerson({ color: C.guard, bodyH: 1.3, stick: true, head: 'guard' });
guard.position.set(-1.4, 0, 2.9);
guard.rotation.y = 2.4;
scene.add(guard);

// كومة الطوب
const pile = new THREE.Group();
pile.position.set(-3.4, 0, 0.2);
for (let i = 0; i < 6; i++) {
  const b = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.28, 0.4),
    new THREE.MeshStandardMaterial({ color: C.brick, roughness: .95 })
  );
  b.position.set((i % 3) * 0.66 - 0.66, 0.14 + Math.floor(i / 3) * 0.29, 0);
  b.castShadow = true;
  pile.add(b);
}
scene.add(pile);

// مكان التسليم
const dropZone = new THREE.Group();
dropZone.position.set(3.4, 0, 0.2);
scene.add(dropZone);
const baseSlab = new THREE.Mesh(
  new THREE.BoxGeometry(4.2, 0.16, 2.4),
  new THREE.MeshStandardMaterial({ color: 0x6f4a2c })
);
baseSlab.receiveShadow = true;
dropZone.add(baseSlab);

// القائد
const commander = makePerson({ color: C.commander, bodyH: 1.35, stick: true, head: 'guard' });
commander.position.set(0, 0, -11);
commander.visible = false;
scene.add(commander);

// الوزير
const vizier = makePerson({ color: C.vizier, bodyH: 1.4, crown: true, head: 'vizier' });
vizier.position.set(0, 0, -12);
vizier.visible = false;
scene.add(vizier);

// العرش
const throne = new THREE.Group();
const seat = new THREE.Mesh(
  new THREE.BoxGeometry(1.8, 0.35, 1.5),
  new THREE.MeshStandardMaterial({ color: 0x6b4a24, roughness: .8 })
);
seat.position.y = 0.9; seat.castShadow = true; seat.receiveShadow = true;
throne.add(seat);
const backRest = new THREE.Mesh(
  new THREE.BoxGeometry(1.8, 1.7, 0.28),
  new THREE.MeshStandardMaterial({ color: 0x7a5528, roughness: .8 })
);
backRest.position.set(0, 1.9, -0.6); backRest.castShadow = true;
throne.add(backRest);
const step = new THREE.Mesh(
  new THREE.BoxGeometry(3.4, 0.9, 2.4),
  new THREE.MeshStandardMaterial({ color: 0x8d5f38, roughness: .95 })
);
step.position.y = 0.45; step.castShadow = true; step.receiveShadow = true;
throne.add(step);
throne.position.set(0, 0, -11.5);
throne.visible = false;
scene.add(throne);

// عبيد بيمشوا في الفناء (لما تبقى ملك)
const slaves = [];
function makeSlave(i) {
  const s = makePerson({ color: 0xd9a066, bodyH: 1.05 });
  const brick = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.22, 0.3),
    new THREE.MeshStandardMaterial({ color: C.brick })
  );
  brick.position.y = 1.55;
  brick.castShadow = true;
  s.add(brick);
  s.userData.phase = i * 1.1;
  s.visible = false;
  scene.add(s);
  slaves.push(s);
  return s;
}
for (let i = 0; i < 4; i++) makeSlave(i);


/* ============================================================
   السكينة والزحمة
   ============================================================ */

// سكينة مرمية على الأرض — تاخدها وتخبط الحارس في ضهره
const knife = new THREE.Group();
{
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.5, 0.16),
    new THREE.MeshStandardMaterial({ color: 0xcfd3d6, metalness: .35, roughness: .45, flatShading: true })
  );
  blade.position.y = 0.24;
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.22, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x5a3a1e, roughness: 1, flatShading: true })
  );
  grip.position.y = -0.1;
  knife.add(blade);
  knife.add(grip);
  knife.rotation.z = Math.PI / 2;      // مرمية على الأرض
  knife.position.set(2.6, 0.1, 4.6);
  scene.add(knife);
}

/* ============================================================
   خد مكانه: بعد ما الحارس يقع، حد جديد بيدخل الحوش ويشيل مكانه
   ============================================================ */

const beat = {
  state: 'idle',     // idle | arrive | beg | work | pile | haul | done
  slave: null,
  brick: null,
  timer: 0,
};

function startReplaceBeat() {
  if (beat.state !== 'idle') return;
  beat.state = 'arrive';
  const s = makePerson({ color: 0xd9a066, bodyH: 1.05 });
  s.position.set(0, 0, 14.6);
  scene.add(s);
  beat.slave = s;
  // طوبة على دماغه زي باقي العبيد
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.3), new THREE.MeshStandardMaterial({ color: C.brick }));
  b.position.y = 1.86;
  s.add(b);
  beat.brick = b;
  el.actionBtn.classList.remove('hide');
  el.actionBtn.textContent = 'اشتم';
  say('', 'الباب اتفتح. حد جديد داخل الحوش، وماسك طوبة.', 3.4);
  refreshGoal();
}

// بيحرك العبد الجديد في مراحل المشهد
function updateBeat(dt) {
  if (beat.state === 'idle' || beat.state === 'done') return;
  const s = beat.slave;
  if (!s) return;

  const walkTo = function (tx, tz, speed) {
    const dx = tx - s.position.x;
    const dz = tz - s.position.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.35) return true;
    const step = Math.min(d, speed * dt);
    s.position.x += (dx / d) * step;
    s.position.z += (dz / d) * step;
    s.rotation.y = Math.atan2(dx, dz);
    animateWalk(s, true, performance.now() / 120);
    return false;
  };

  if (beat.state === 'arrive') {
    // بيقف قدام اللاعب بـ2.3 متر، على الناحية اللي الكاميرا شايفاها (الكاميرا ورا اللاعب وبتبص لـ -z)
    const tx = Math.max(-14.5, Math.min(14.5, player.position.x + 1.4));
    const tz = Math.max(-12.5, Math.min(12.5, player.position.z - 2.0));
    if (walkTo(tx, tz, 2.6)) {
      beat.state = 'beg';
      animateWalk(s, false, 0);
      // بيبص للاعب وهو بيتوسل، وبيوطّي نفسه
      s.rotation.y = Math.atan2(player.position.x - s.position.x, player.position.z - s.position.z);
      s.scale.set(1, 0.78, 1);
      s.rotation.x = 0.16;
      // اللاعب بيلف ويبص له، عشان المشهد يبان
      player.rotation.y = Math.atan2(s.position.x - player.position.x, s.position.z - player.position.z);
      say('عبد', pickVoiced(LINES.slavesBeg, LINES.slaves), 3.0);
      refreshGoal();
    }
  } else if (beat.state === 'work') {
    // بيشيل مكانك: رايح للكومة
    if (walkTo(pile.position.x, pile.position.z + 1.2, 2.6)) {
      beat.state = 'haul';
      animateWalk(s, false, 0);
    }
  } else if (beat.state === 'haul') {
    if (walkTo(dropZone.position.x, dropZone.position.z - 1.2, 2.6)) {
      beat.state = 'done';
      animateWalk(s, false, 0);
      s.remove(beat.brick);
      const pl = pickVoiced(LINES.player);
      if (pl) say('إنت', pl, 4);
      refreshGoal();
      // الفصل اللي بعده يفتح بعد ما الكلام يخلص (مش فوقه)
      if (game.act === 1) afterSpeech(function () { if (game.act === 1) startMission(); });
    }
  }
}

// بينفّذ حاجة بعد ما طابور الكلام يفضى (أو بعد 9 ثواني كحد أقصى)
function afterSpeech(fn) {
  const t0 = performance.now();
  const wait = function () {
    const busy = Speech.cur || Speech.queue.length;
    if (!busy || performance.now() - t0 > 15000) { fn(); return; }
    setTimeout(wait, 200);
  };
  setTimeout(wait, 400);
}

// اللاعب بيشتم العبد الجديد: نفس كلام الحارس، بس المرة دي من بقه هو
function curseNewSlave() {
  if (beat.state !== 'beg') return;
  beat.state = 'work';
  beat.slave.scale.set(1, 1, 1);
  beat.slave.rotation.x = 0;
  say('إنت', pickVoiced(LINES.guard), 3.6);
  el.actionBtn.classList.add('hide');
  const out = pickVoiced(LINES.slavesOut, LINES.slaves);
  if (out) say('عبد', out, 3.0);
  hitPerson(beat.slave, player.position.x, player.position.z, 0.5);
  refreshGoal();
}

// زحمة: ناس بتمشي في مسارات في المدينة — رايحة جاية، مش بتلف في دواير
const LANES = [
  [[6.6, 13], [6.6, -9]],
  [[10.4, -7], [10.4, 13]],
  [[13.8, 11], [13.8, -5]],
  [[-6.5, 11], [-6.5, -11]],
  [[-10.5, 9], [-10.5, -7]],
  [[2.2, 13], [2.2, -9]],
  [[-13, 12], [7, 12]],
  [[-14, -9], [4, -9]],
];
const crowd = [];
for (let i = 0; i < 14; i++) {
  const person = makePerson({
    color: [0xb5651d, 0x2f4470, 0x6b4b8a, 0x8d5a2b, 0x2f6b4f][i % 5],
    bodyH: 0.95 + (i % 3) * 0.05,
  });
  scene.add(person);
  const lane = LANES[i % LANES.length];
  // كل واحد يبدأ في حتة مختلفة على مساره (مش كلهم في نفس النقطة)
  const f = (i * 0.37) % 1;
  person.position.set(
    lane[0][0] + (lane[1][0] - lane[0][0]) * f,
    0,
    lane[0][1] + (lane[1][1] - lane[0][1]) * f
  );
  crowd.push({
    mesh: person,
    lane: lane,
    dir: i % 2 ? 1 : -1,
    speed: 1.05 + (i % 3) * 0.12,
    walk: i * 0.7,
  });
}


/* ============================================================
   ٥) حالات اللعب
   ============================================================ */

const game = {
  state: 'menu',        // menu | play | end
  guardMode: 'patrol',  // patrol | beat
  guardWp: 0,
  idleT: 0,             // قد إيه واقف من غير شغل
  lastPx: 0, lastPz: 0,
  guardHitTimer: 0,
  hasKnife: false,
  guardDead: false,
  act: 1,               // 1 عبد | 2 مأمورية | 3 ملك | 4 الوزير
  hp: SETTINGS.playerHp,
  bricks: 0,
  kills: 0,
  carrying: false,
  enemyHp: 0,
  enemyMaxHp: 0,
  enemyHitTimer: 0,
  strikeTimer: 0,
  shoutCount: 0,
  guardTimer: 4,
  busy: false,          // وقت الكلام/المشهد ممنوع تتحرك
};

const el = {
  hud: document.getElementById('hud'),
  actPill: document.getElementById('actPill'),
  goalText: document.getElementById('goalText'),
  bricks: document.getElementById('bricks'),
  hpbar: document.getElementById('hpbar'),
  sub: document.getElementById('sub'),
  subWho: document.getElementById('subWho'),
  subText: document.getElementById('subText'),
  actionBtn: document.getElementById('actionBtn'),
  menu: document.getElementById('menu'),
  end: document.getElementById('end'),
  endTitle: document.getElementById('endTitle'),
  endLine: document.getElementById('endLine'),
  endBricks: document.getElementById('endBricks'),
  endKills: document.getElementById('endKills'),
  endRank: document.getElementById('endRank'),
  micWrap: document.getElementById('micwrap'),
  micBtn: document.getElementById('micBtn'),
  micBars: document.getElementById('micbars'),
  micHeard: document.getElementById('micheard'),
  playBtn: document.getElementById('playBtn'),
  continueBtn: document.getElementById('continueBtn'),
  howBtn: document.getElementById('howBtn'),
  settingsBtn: document.getElementById('settingsBtn'),
  menuBtn: document.getElementById('menuBtn'),
  pauseBtn: document.getElementById('pauseBtn'),
  soundToggle: document.getElementById('soundToggle'),
  diffSeg: document.getElementById('diffSeg'),
  clearSave: document.getElementById('clearSave'),
  screens: {
    menu: document.getElementById('menu'),
    how: document.getElementById('how'),
    settings: document.getElementById('settings'),
    end: document.getElementById('end'),
  },
  againBtn: document.getElementById('againBtn'),
};


/* ============================================================
   الصوت البشري — كل سطر في LINES له ملف صوت جوه التطبيق
   (مفيش نت، مفيش أي طلب بره. لو الملف مش موجود، السطر يظهر مكتوب وبس.)
   ============================================================ */

// ==== VOICE MAP START (بيتولّد أوتوماتيك من voice.py — متعدلوش بإيدك) ====
const VOICE = {
  "شيل الطوب يا ابن الكلب... أقصد يا ابن الحاج.": 'voice/g01.mp3',
  "إنت بتبصلي ليه؟ الطوب مش عاجبك؟": 'voice/g02.mp3',
  "شغلك ده مش محتاج عقل، عشان كده إنت مناسب جدًا.": 'voice/g03.mp3',
  "الطوب ده هيبقى هرم. إنت مش هتشوفه.": 'voice/g04.mp3',
  "سؤال بجد: إنت ليه لسه عايش؟": 'voice/g05.mp3',
  "كمل كمل، إنت بتعمل حاجة مهمة. مش للدنيا، بس مهمة.": 'voice/g06.mp3',
  "امبارح كنت بتشكي من ضهرك. النهاردة ضهرك مش بتاعك.": 'voice/g07.mp3',
  "لو اشتغلت كويس ممكن نبقى نأكلك.": 'voice/g08.mp3',
  "أنا بحبك والله... بحبك موت. بس متكلمش.": 'voice/g09.mp3',
  "إنت مش عبد، إنت عبد ومبتفهمش. فرق كبير.": 'voice/g10.mp3',
  "شيل تاني. أنا مش بتكلم، أنا بوجه.": 'voice/g11.mp3',
  "مين ده؟ العبد اللي اتكلم؟": 'voice/c01.mp3',
  "متعرفش مين أنا؟ أنا اللي بيقول للناس إنت مين.": 'voice/c02.mp3',
  "اتكلم تاني، وأنا أوريك يعني إيه سؤال.": 'voice/c03.mp3',
  "شيل الطوب يا حبيبي. أنا كنت مكانك... وأسوأ.": 'voice/p01.mp3',
  "إنت بتتعب عشان أنا أرتاح. دي حكمة قديمة.": 'voice/p02.mp3',
  "متزعلش، أنا اتظلمت قبلك. وطلعت فوق. إنت كمان ممكن... متبقاش.": 'voice/p03.mp3',
  "الطوب مش تقيل. اللي تقيل إنك تفتكر إنك إنسان.": 'voice/p04.mp3',
  "شكرًا على مجهودك. مش هقولها تاني.": 'voice/p05.mp3',
  "إنت شايف الهرم ده؟ أنا شفته. إنت هتشيله.": 'voice/p06.mp3',
  "إنت فاكر إنك ملك؟ أنا اللي مسحتك على العرش.": 'voice/v01.mp3',
  "الملك بيحكم، وأنا بحكم الملك. فهمت ولا أشرحلك بالطوب؟": 'voice/v02.mp3',
  "كل اللي تحتك ملكك. وكل اللي فوقك... أنا.": 'voice/v03.mp3',
  "قعدتك حلوة؟ أنا اللي جبتها. وأنا اللي هشيلها.": 'voice/v04.mp3',
  "أيوه يا مولاي.": 'voice/s01.mp3',
  "حاضر يا مولاي.": 'voice/s02.mp3',
  "من عنيا يا مولاي.": 'voice/s03.mp3',
  "افتح عينك. الطوب هناك، والحيطة هناك. مش محتاج تفكر كتير.": 'voice/n01.mp3',
  "القائد شتمك قدام الكل. روّح له واقتله. مفيش محكمة، ومفيش سؤال.": 'voice/n02.mp3',
  "الملك مات. مفيش ملك. ... إنت أقرب واحد للعرش.": 'voice/n03.mp3',
  "أول قرار ليك كملك: محدش يقعد.": 'voice/n04.mp3',
  "قوم من العرش. العرش مش بتاعك، العرش بتاعي أنا.": 'voice/n05.mp3',
  "قرب شوية. الضرب من بعيد مش بيمسك.": 'voice/n06.mp3',
  "... كنت فاكر إنك مش هتقدر.": 'voice/n07.mp3',
  "... ده مش عدل.": 'voice/n08.mp3',
  "أهو ده اللي أنا بقوله. اشتغلت. يعني ممكن تشتغل. يعني إنت مش غبي، إنت بس كسول.": 'voice/n09.mp3',
  "اسكت، مش عايز أسمع لك صوت.": 'voice/r01.mp3',
  "إنت بتهددني؟ إنت؟": 'voice/r02.mp3',
  "كلام كتير من عبد مفيهوش طوب.": 'voice/r03.mp3',
  "سامعك. وبرضه مش مهتم.": 'voice/r04.mp3',
  "قول تاني، بس المرة دي وإنت شايل.": 'voice/r05.mp3',
  "إنت فاكر إن الكلام بيعمل حاجة؟": 'voice/r06.mp3',
  "أه. حلو. شيل الطوب.": 'voice/r07.mp3',
  "ربنا يهديك... ولا لأ، خليك كده.": 'voice/r08.mp3',
  "إنت بتكلم مين؟": 'voice/r09.mp3',
  "متتكلمش معايا. إنت بتشيل، أنا بقرر.": 'voice/r10.mp3',
  "آه، اشتكي. أنا كمان اشتكيت، ومحدش سمعني.": 'voice/r11.mp3',
  "خلص كلامك؟ الطوب مستنيك.": 'voice/r12.mp3',
  "واحد. مفيش حد شاف.": 'voice/k01.mp3',
  "الحارس وقع. ومحدش سأل عنه.": 'voice/k02.mp3',
  "كنت فاكر إنك هتعيش أكتر من كده.": 'voice/k03.mp3',
  "شفت السكينة في إيده. خدتها.": 'voice/k04.mp3',
  "شوفوا العبد بيعمل إيه.": 'voice/cr01.mp3',
  "سيبه، ده مجنون.": 'voice/cr02.mp3',
  "أنا مش شايف حاجة. أنت شوفت حاجة؟": 'voice/cr03.mp3',
  "إنت واقف ليه؟ إيدك مش بتشتغل، أنا هشغلها.": 'voice/g12.mp3',
  "يلا يا ابن الكلب، اتحرك.": 'voice/g13.mp3',
  "إنت يا ابن الوسخ، الطوب مش هيشيل نفسه.": 'voice/g14.mp3',
  "اسكت يا ولد يا وسخ.": 'voice/g15.mp3',
  "إنت أوسخ حاجة في الحوش ده.": 'voice/g16.mp3',
  "يا صرصار، يا ابن الصرصار.": 'voice/g17.mp3',
  "بقى ده شغل؟ ده شغل كلب.": 'voice/g18.mp3',
  "إنت مش عبد، إنت مصيبة.": 'voice/g19.mp3',
  "امشي يا حيوان، امشي.": 'voice/g20.mp3',
  "ولد زي الزفت.": 'voice/g21.mp3',
  "إيدك يا قذارة.": 'voice/g22.mp3',
  "مفيش فيك حاجة تنفع، ولا حتى الشكل.": 'voice/g23.mp3',
  "شكل منظرك بيوجع قلبي.": 'voice/g24.mp3',
  "إنت يا عم بتعمل إيه؟": 'voice/r13.mp3',
  "إيه ده؟ إنت بتهزر معايا؟": 'voice/r14.mp3',
  "بص على ده، بيتكلم.": 'voice/r15.mp3',
  "أقول لك إيه... روح ربّي نفسك.": 'voice/r16.mp3',
  "مين سمعك أصلاً؟": 'voice/r17.mp3',
  "إيه ده؟! إيه اللي بيحصل ده؟": 'voice/r18.mp3',
  "يا نهار اسود، ده عمل إيه؟": 'voice/r19.mp3',
  "لا لا لا، ده كلام تاني.": 'voice/r20.mp3',
  "معلش يا مولاي... أنا لسه جاي. والله لسه جاي.": 'voice/sb01.mp3',
  "أنا كنت في السوق. كنت بشتري بصل. بصل وبس.": 'voice/sb02.mp3',
  "أنا عندي عيلة. مش فاكر أسماءهم، بس عندي.": 'voice/sb03.mp3',
  "أنا ممكن أفيدك. أنا بعرف أقرأ. تقريبًا. بحروف.": 'voice/sb04.mp3',
  "أنا مش زي اللي كان هنا. أنا أسوأ، بس أسرع.": 'voice/sb05.mp3',
  "متبصليش كده. أنا مبسوط. أنا مبسوط جدًا إني هنا.": 'voice/sb06.mp3',
  "أنا آسف على كل حاجة عملتها. وأنا لسه معملتهاش.": 'voice/sb07.mp3',
  "أنا شايل. أنا شايل! بص، أنا شايل.": 'voice/so01.mp3',
  "مش مهم الطوب. المهم إني مبسوط. أنا مبسوط؟": 'voice/so02.mp3',
  "الحيطة دي عالية. أنا مش عالي. إحنا مش متفقين.": 'voice/so03.mp3',
  "أنا لو مت، مين هيشيل الباقي؟": 'voice/so04.mp3',
  "شكرًا على الفرصة. بجد. أول فرصة في حياتي.": 'voice/so05.mp3',
  "أنا بحب الشغل ده أكتر من أهلي. مش صعب، أهلي بعيدين.": 'voice/so06.mp3',
  "أنا مش بفهم، بس أنا موافق.": 'voice/s04.mp3',
  "تمام يا مولاي. الطوب مش هيمشي لوحده.": 'voice/s05.mp3',
  "الله يطول في عمرك... أو ما يطولش، مش مشكلتي.": 'voice/s06.mp3',
  "أنا مش بحب الدم. بس مش بعدد عليه.": 'voice/v05.mp3',
  "الملك الجديد بيبدأ دايمًا بحماس. وبينتهي دايمًا بالطوب.": 'voice/v06.mp3',
  "إنت لسه مبتدئ. أنا بقالي سنين ببتدي.": 'voice/v07.mp3',
  "خد راحتك في العرش. أنا هقعد جانبك. دايماً جانبك.": 'voice/v08.mp3',
};
// ==== VOICE MAP END ====

const Voice = {
  cache: {},
  cur: null,
  muted: false,
  init() {
    if (this.ready) return;
    this.ready = true;
    for (const k in VOICE) {
      const a = new Audio(VOICE[k]);
      a.preload = 'auto';
      this.cache[VOICE[k]] = a;
    }
  },
  // بيرجع طول الملف بالثواني (أو تقدير) عشان السطر المكتوب يفضل على الشاشة مع الصوت
  play(text) {
    const src = VOICE[text];
    if (!src || this.muted) return 0;
    let a = this.cache[src];
    if (!a) { a = new Audio(src); a.preload = 'auto'; this.cache[src] = a; }
    try {
      if (this.cur && this.cur !== a) this.cur.pause();
      a.currentTime = 0;
      const pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});



      this.cur = a;
    } catch (e) { return 0; }
    const d = a.duration;
    if (isFinite(d) && d > 0) return d + 0.5;
    return text.length / 13 + 1.3;
  },
  stop() {
    if (this.cur) { try { this.cur.pause(); this.cur.currentTime = 0; } catch (e) {} this.cur = null; }
  },
};


/* ============================================================
   المايك — إنت بتتكلم، واللي فوقك بيرد من جُمل مكتوبة
   مفيش AI ومفيش سيرفر: بنشوف كلمة في كلامك ونختار جملة مناسبة.
   الكلام بيتحوّل لنص بمايك الأندرويد (SpeechRecognizer) — الكود في
   MainActivity.java، واللعبة بتكلمه من خلال AndroidMic.
   ============================================================ */

const G = LINES.guard;
const V = LINES.vizier;

// كل نوع كلام وليه جُمل رد. لو مفيش تطابق، بيرد رد زهقان.
const TALK_BACK = {
  guard: {
    threat:  ['إنت بتهددني؟ إنت؟', 'كلام كتير من عبد مفيهوش طوب.'],
    insult:  ['كلام كتير من عبد مفيهوش طوب.', 'إنت فاكر إن الكلام بيعمل حاجة؟'],
    pain:    [G[6]],                       // امبارح كنت بتشكي من ضهرك...
    food:    ['أه. حلو. شيل الطوب.', G[7]], // لو اشتغلت كويس ممكن نبقى نأكلك
    leave:   ['إنت فاكر إن الكلام بيعمل حاجة؟', 'سامعك. وبرضه مش مهتم.'],
    sorry:   ['ربنا يهديك... ولا لأ، خليك كده.'],
    thanks:  ['سامعك. وبرضه مش مهتم.', 'أه. حلو. شيل الطوب.'],
    king:    [G[3]],                       // الطوب ده هيبقى هرم
    why:     [G[4]],                       // سؤال بجد: إنت ليه لسه عايش؟
    dismiss: ['اسكت، مش عايز أسمع لك صوت.', 'قول تاني، بس المرة دي وإنت شايل.',
              'بص على ده، بيتكلم.', 'مين سمعك أصلاً؟'],
    tooMuch: ['أقول لك إيه... روح ربّي نفسك.'],
  },
  vizier: {
    threat:  [V[2]],                       // كل اللي تحتك ملكك... وأنا
    insult:  [V[0]],                       // إنت فاكر إنك ملك؟
    pain:    [V[3]],                       // قعدتك حلوة؟ أنا اللي جبتها
    leave:   [V[1]],                       // الملك بيحكم، وأنا بحكم الملك
    dismiss: [V[1]],
  },
};

// الكلمات اللي بنطابقها في كلامه (بتتقارن بعد تنضيف الحروف)
const INTENTS = [
  { id: 'threat', words: ['هقتلك', 'اقتلك', 'هخبطك', 'هضربك', 'هدبحك', 'هخلص منك', 'هكسرك'] },
  { id: 'insult', words: ['كلب', 'حقير', 'قذر', 'وسخ', 'غبي', 'حيوان', 'تافه', 'خس', 'نتن'] },
  { id: 'sorry',  words: ['اسف', 'معلش', 'سامحني', 'غلطت', 'مش هعمل'] },
  { id: 'pain',   words: ['تعبان', 'قادر', 'ضهري', 'وجع', 'عيان', 'حران', 'عطشان', 'جعان'] },
  { id: 'food',   words: ['اكل', 'عيش', 'ميه', 'مياه', 'شرب', 'فطار', 'غدا'] },
  { id: 'leave',  words: ['سبني', 'امشي', 'اطلع', 'حررني', 'فكني', 'سيبني'] },
  { id: 'thanks', words: ['شكرا', 'الشكر', 'شكر', 'تسلم', 'ربنا', 'جزاك'] },
  { id: 'king',   words: ['ملك', 'العرش', 'عرش'] },
  { id: 'why',    words: ['ليه', 'ازاي', 'لماذا'] },
];

// بيشيل التشكيل ويوحّد الحروف ويلزق الحروف المكررة عشان المقارنة تبقى سهلة
function normalizeAr(s) {
  return String(s)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')   // تشكيل وتطويل
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىي]/g, 'ي')
    .replace(/[ةه]/g, 'ه')
    .replace(/[ؤئء]/g, 'ء')
    .replace(/[^\u0621-\u064Aa-z0-9 ]/g, ' ')
    .replace(/(.)\1{2,}/g, '$1$1')                    // "هققتتلك" تبقى "هقتلك"
    .replace(/\s+/g, ' ')
    .trim();
}

// قد إيه الكلمة دي قريبة من كلمة في القايمة: ٢ = نفس الكلمة، ١.٥ = بداية، ١ = جواها
function wordScore(word, key) {
  if (!word || !key) return 0;
  if (word === key) return 2;
  if (word.indexOf(key) === 0) return 1.5;
  if (key.length > 4 && word.indexOf(key) > -1) return 1;
  return 0;
}

// بيرجع أحسن نوع كلام (threat / insult / ...) من كذا نتيجة تحويل، أو null
function bestTalk(cands) {
  const list = Array.isArray(cands) ? cands : [cands];
  let best = null, bestScore = 0;
  for (let c = 0; c < list.length; c++) {
    const words = normalizeAr(list[c] || '').split(' ').filter(Boolean);
    for (let i = 0; i < INTENTS.length; i++) {
      const keys = INTENTS[i].words;
      let score = 0;
      for (let j = 0; j < keys.length; j++) {
        const k = normalizeAr(keys[j]);
        for (let w = 0; w < words.length; w++) score += wordScore(words[w], k);
      }
      if (score > 0) {
        score += (list.length - c) * 0.05;   // النتيجة الأولى بتاخد أفضلية بسيطة لو التعادل
        if (score > bestScore) { bestScore = score; best = INTENTS[i].id; }
      }
    }
  }
  return bestScore > 0 ? best : null;
}

// نوع الكلام من نص واحد (زي الأول)
function matchTalk(raw) { return bestTalk([raw]); }

// أحسن نص من نتايج التحويل: اللي بيلاقي فيه كلام مفهوم، وإلا الأطول
function bestCandidate(cands) {
  const list = (Array.isArray(cands) ? cands : [cands]).filter(Boolean);
  if (!list.length) return '';
  if (bestTalk(list)) return list[0];
  let longest = list[0];
  for (let i = 1; i < list.length; i++) if (list[i].length > longest.length) longest = list[i];
  return longest;
}

/* ============================================================
   المايك: زرار واحد. بيسجّل بس وقت ما تدوس عليه
   مش بيسجل في أي وقت تاني — عشان مايسمعش صوت اللعبة نفسه
   ============================================================ */

const Mic = {
  on: false,        // بيسجّل دلوقتي
  tries: 0,
  maxTimer: 0,
  closeTimer: 0,

  supported() {
    return !!(window.AndroidMic && window.AndroidMic.available && window.AndroidMic.available());
  },

  // الزرار: دوسة تفتح، دوسة تقفل
  toggle() { if (Mic.on) Mic.stop(); else Mic.start(); },

  start() {
    if (Mic.on || game.state !== 'play') return;
    if (!Mic.supported()) { Mic.flash('المايك مش متاح على التليفون ده'); return; }
    // مش بنسمعه وهو بيتكلم: عشان مايسمعش صوته هو
    if (Speech.busy()) { Mic.flash('استنى الحارس يخلص'); return; }
    Mic.on = true;
    Mic.tries = 0;
    el.micBtn.classList.add('on');
    Mic.showOverlay('اتكلم...');
    try { window.AndroidMic.start(); } catch (e) { Mic.stop(); }
    // لو سكت كتير، بنقفل لوحدنا
    clearTimeout(Mic.maxTimer);
    Mic.maxTimer = setTimeout(Mic.stop, SETTINGS.micMaxSeconds * 1000);
  },

  stop() {
    clearTimeout(Mic.maxTimer);
    if (Mic.on) { try { window.AndroidMic.stop(); } catch (e) {} }
    Mic.on = false;
    el.micBtn.classList.remove('on');
    Mic.hideOverlay();
  },

  // رسالة سريعة في شريط المايك
  flash(text) {
    Mic.showOverlay(text);
    clearTimeout(Mic.closeTimer);
    Mic.closeTimer = setTimeout(Mic.hideOverlay, 1500);
  },

  showOverlay(text) {
    el.micWrap.classList.remove('hide');
    if (text) el.micHeard.textContent = text;
  },
  hideOverlay() {
    el.micWrap.classList.add('hide');
    Mic.setLevel(0);
  },

  // شريط المستوى: بيترسم من مستوى الصوت الحقيقي اللي جاي من الأندرويد
  setLevel(v) {
    const bars = el.micBars.children;
    const t = (typeof performance !== 'undefined' ? performance.now() : 0) / 150;
    for (let i = 0; i < bars.length; i++) {
      const wobble = 0.45 + 0.55 * Math.abs(Math.sin((i + 1) * 1.9 + t));
      bars[i].style.height = (3 + Math.round(25 * v * wobble)) + 'px';
    }
  },

  heard(text) { el.micHeard.textContent = text; },

  // بيرد على اللي قاله: بيدوّر على كلمة مفهومة في كل النتايج وبيختار جملة
  reply(cands) {
    const kingStage = game.act >= 3;
    const pool = kingStage ? TALK_BACK.vizier : TALK_BACK.guard;
    const id = bestTalk(cands);
    Mic.talkCount = (Mic.talkCount || 0) + 1;
    let list = (id && pool[id]) ? pool[id] : pool.dismiss;
    // لو كتر الكلام من غير طلب واضح، الحارس بيقفل الموضوع
    if (!kingStage && !id && pool.tooMuch && Mic.talkCount >= 3) list = pool.tooMuch;
    say(kingStage ? 'الوزير' : 'الحارس', pickLine(list), 5.5);
  },
};

// الأندرويد بينده على الدوال دي
window.MicBridge = {
  onStart() { Mic.tries = 0; },                    // التليفون بدأ يسمع
  onLevel(v) { if (Mic.on) Mic.setLevel(Math.min(1, v)); },
  onEnd() { if (Mic.on) Mic.heard('لحظة...'); },   // سكت: بنستنى النتيجة
  onPartial(t) { if (Mic.on && t) Mic.heard(t); },
  // cands: كل النتايج اللي التليفون رجّعها (مش أول واحدة بس)
  onResult(cands) {
    const text = bestCandidate(cands);
    Mic.stop();
    if (!text) { Mic.flash('مسمعتش حاجة. جرّب تاني.'); return; }
    Mic.flash(text);
    clearTimeout(Mic.closeTimer);
    Mic.closeTimer = setTimeout(Mic.hideOverlay, 1700);
    Mic.reply(cands);
  },
  onError(code) {
    const wasOn = Mic.on;
    Mic.stop();
    if (!wasOn) return;
    if (code === 6 || code === 7) { Mic.flash('مسمعتش حاجة. جرّب تاني.'); return; }
    if (code === 8) { Mic.flash('المايك مرفوض من إعدادات التليفون'); return; }
    Mic.flash('المايك مش شغّال دلوقتي');
  },
};

/* ============================================================
   الكلام على الشاشة: طابور — جملة واحدة في المرة، وبعدها سكوت قصير
   ============================================================ */

const Speech = {
  queue: [],
  cur: null,
  timer: 0,
  gapTimer: 0,
  last: '',

  // بيحط جملة في الطابور. لو الطابور مليان، أقدم جملة مستنية بتتشال
  push(who, text, seconds) {
    if (!text) return;
    if (text === Speech.last) return;               // مفيش جملة تتكرر ورا بعضها
    if (Speech.queue.length >= SETTINGS.maxQueued) Speech.queue.shift();
    Speech.queue.push({ who: who || '', text: text, secs: seconds || 4.2 });
    Speech.next();
  },

  // بيقول اللي بعدها لو مفيش حاجة بتتقال دلوقتي
  next() {
    if (Speech.cur || !Speech.queue.length) return;
    clearTimeout(Speech.gapTimer);
    const line = Speech.queue.shift();
    Speech.cur = line;
    Speech.last = line.text;
    el.subWho.textContent = line.who;
    el.subText.textContent = line.text;
    el.sub.classList.remove('hide');
    const voiced = Voice.play(line.text);
    const hold = Math.max(line.secs, voiced);
    clearTimeout(Speech.timer);
    Speech.timer = setTimeout(Speech.done, hold * 1000);
  },

  done() {
    el.sub.classList.add('hide');
    Speech.cur = null;
    Speech.gapTimer = setTimeout(Speech.next, SETTINGS.lineGap * 1000);
  },

  // بيفضي الطابور (إعادة اللعب مثلًا)
  clear() {
    clearTimeout(Speech.timer);
    clearTimeout(Speech.gapTimer);
    Speech.queue.length = 0;
    Speech.cur = null;
    Speech.last = '';
    el.sub.classList.add('hide');
    Voice.stop();
  },

  busy() { return !!Speech.cur; },
};

// كل الكلام في اللعبة بيمر من هنا
function say(who, text, seconds) { Speech.push(who, text, seconds); }

// الهدف اللي على الشاشة دلوقتي — من نفس قايمة المراحل
function currentGoal() {
  if (game.act === 1) {
    if (beat.state === 'arrive' || beat.state === 'beg') return 'خد مكان الحارس';
    if (beat.state === 'work' || beat.state === 'haul') return 'خليه هو اللي يشيل';
    if (game.bricks < SETTINGS.bricksNeeded) return 'شيل ' + game.bricks + '/' + SETTINGS.bricksNeeded + ' طوب';
    if (!game.hasKnife && !game.guardDead) return 'خد السكينة من الأرض';
    if (!game.guardDead) return 'اقتل الحارس';
    return 'خد مكانه';
  }
  if (game.act === 2) return 'اقتل القائد';
  if (game.act === 3) return 'نزّل كلمة (' + game.shoutCount + '/3)';
  if (game.act === 4) return 'اقتل الوزير';
  return '';
}

function refreshGoal() {
  if (el.goalText) el.goalText.textContent = currentGoal();
}

function setAct(n) {
  game.act = n;
  if (n === 1) el.actPill.textContent = 'العبد';
  if (n === 2) el.actPill.textContent = 'المأمورية';
  if (n === 3) el.actPill.textContent = 'الملك';
  if (n === 4) el.actPill.textContent = 'اللي فوقك';
  updateHud();
  refreshGoal();
  if (n >= 2) saveProgress();
}

function updateHud() {
  refreshGoal();
  el.bricks.textContent = game.act === 1
    ? game.bricks + '/' + SETTINGS.bricksNeeded
    : (game.act === 2 || game.act === 4)
      ? Math.max(0, Math.round(game.enemyHp)) + ' حياة العدو'
      : game.shoutCount + '/3 كلام';
  el.hpbar.style.width = Math.max(0, (game.hp / SETTINGS.playerHp) * 100) + '%';
}

function resetGame(silent) {
  game.state = 'play';
  game.hp = SETTINGS.playerHp;
  game.bricks = 0;
  game.kills = 0;
  game.carrying = false;
  game.shoutCount = 0;
  game.guardTimer = 3;
  game.guardDead = false;
  game.hasKnife = false;
  guard.visible = true;
  guard.position.set(-1.4, 0, 2.9);
  guard.rotation.set(0, 2.4, 0);
  guard.userData.fallT = 0;
  knife.visible = true;
  game.busy = false;
  carriedBrick.visible = false;
  player.position.set(0, 0, 4.2);
  player.rotation.y = 0;
  if (player.userData.crown) player.userData.crown.visible = false;
  wallGroup.clear();
  commander.visible = false;
  vizier.visible = false;
  throne.visible = false;
  slaves.forEach((s) => (s.visible = false));
  pile.visible = true;
  closeScreens();
  el.hud.classList.remove('hide');
  el.actionBtn.classList.add('hide');
  Speech.clear();
  setAct(1);
  if (!silent) say('الحارس', 'افتح عينك. الطوب هناك، والحيطة هناك. مش محتاج تفكر كتير.', 5);
  clearProgress();
}

function startMission() {
  setAct(2);
  game.busy = true;
  commander.visible = true;
  game.enemyHp = 100 * SETTINGS.difficulty;
  game.enemyMaxHp = game.enemyHp;
  el.actionBtn.classList.remove('hide');
  el.actionBtn.textContent = 'اضرب';
  say('المأمورية', 'القائد شتمك قدام الكل. روّح له واقتله. مفيش محكمة، ومفيش سؤال.', 5);
  setTimeout(() => {
    game.busy = false;
    say('القائد', pickLine(LINES.commander), 4);
  }, 2200);
  updateHud();
}

function becomeKing() {
  setAct(3);
  game.busy = true;
  game.kills++;
  commander.visible = false;
  throne.visible = true;
  pile.visible = false;
  el.actionBtn.classList.remove('hide');
  el.actionBtn.textContent = 'نزّل كلمة';
  player.position.set(0, 0.95, -11.5);
  player.rotation.y = Math.PI;
  player.userData.crown = player.userData.crown || null;
  const crown = makePerson.crownFor(player);
  if (crown) crown.visible = true;

  slaves.forEach((s, i) => {
    s.visible = true;
    s.position.set(-6 + i * 4, 0, -6);
  });

  say('', 'الملك مات. مفيش ملك. ... إنت أقرب واحد للعرش.', 4.5);
  setTimeout(() => {
    game.busy = false;
    say('إنت', 'أول قرار ليك كملك: محدش يقعد.', 4);
  }, 3600);
  updateHud();
}

function meetVizier() {
  setAct(4);
  game.busy = true;
  vizier.visible = true;
  game.enemyHp = 120 * SETTINGS.difficulty;
  game.enemyMaxHp = game.enemyHp;
  el.actionBtn.textContent = 'اضرب';
  say('الوزير', pickLine(LINES.vizier), 5);
  setTimeout(() => {
    game.busy = false;
    say('الوزير', 'قوم من العرش. العرش مش بتاعك، العرش بتاعي أنا.', 4);
  }, 2600);
  updateHud();
}

function finishSlice() {
  game.state = 'end';
  clearProgress();
  el.endTitle.textContent = 'خلصت الحتة دي';
  el.endLine.textContent = 'قتلت اللي فوقك، وبقيت إنت اللي فوق. وفوقك لسه في حد. السلّم مش بيخلص.';
  el.endBricks.textContent = game.bricks;
  el.endKills.textContent = game.kills;
  el.endRank.textContent = 'فوق الكل';
  el.hud.classList.add('hide');
  el.sub.classList.add('hide');
  el.actionBtn.classList.add('hide');
  el.end.classList.remove('hide');
}

// تاج اللاعب
makePerson.crownFor = function (person) {
  if (!person.userData.crownMesh) {
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.34, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: C.gold, metalness: .7, roughness: .3, emissive: 0x3a2600 })
    );
    crown.position.y = 1.76;
    person.add(crown);
    person.userData.crownMesh = crown;
  }
  return person.userData.crownMesh;
};


/* ============================================================
   ٦) التحكم
   ============================================================ */

const stick = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0, dx: 0, dy: 0 };
const keys = {};
const MAX_R = 58;

function startStick(x, y, id) {
  stick.active = true; stick.id = id;
  stick.ox = x; stick.oy = y; stick.x = x; stick.y = y; stick.dx = 0; stick.dy = 0;
}
function moveStick(x, y) {
  const dx = x - stick.ox, dy = y - stick.oy;
  const len = Math.hypot(dx, dy);
  const k = len > MAX_R ? MAX_R / len : 1;
  stick.x = stick.ox + dx * k;
  stick.y = stick.oy + dy * k;
  stick.dx = (dx * k) / MAX_R;
  stick.dy = (dy * k) / MAX_R;
}
function endStick() { stick.active = false; stick.id = null; stick.dx = 0; stick.dy = 0; }

canvas.addEventListener('pointerdown', (e) => {
  if (game.state !== 'play') return;
  if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
  startStick(e.clientX, e.clientY, e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (stick.active && e.pointerId === stick.id) moveStick(e.clientX, e.clientY);
});
['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => {
  canvas.addEventListener(ev, (e) => { if (e.pointerId === stick.id) endStick(); });
});

if (!window.PointerEvent) {
  canvas.addEventListener('touchstart', (e) => {
    if (game.state !== 'play') return;
    const t = e.changedTouches[0];
    startStick(t.clientX, t.clientY, t.identifier);
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchmove', (e) => {
    if (!stick.active) return;
    for (const t of e.changedTouches) if (t.identifier === stick.id) moveStick(t.clientX, t.clientY);
    e.preventDefault();
  }, { passive: false });
  ['touchend', 'touchcancel'].forEach((ev) => {
    canvas.addEventListener(ev, (e) => {
      for (const t of e.changedTouches) if (t.identifier === stick.id) endStick();
    });
  });
}

window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

function inputVector() {
  let ix = 0, iy = 0;
  if (stick.active) { ix = stick.dx; iy = stick.dy; }
  if (keys['arrowleft'] || keys['a']) ix -= 1;
  if (keys['arrowright'] || keys['d']) ix += 1;
  if (keys['arrowup'] || keys['w']) iy -= 1;
  if (keys['arrowdown'] || keys['s']) iy += 1;
  const len = Math.hypot(ix, iy);
  if (len > 1) { ix /= len; iy /= len; }
  return { ix, iy };
}

el.actionBtn.addEventListener('click', doAction);
el.micBtn.addEventListener('click', Mic.toggle);

function doAction() {
  if (game.state !== 'play' || game.busy) return;

  if (game.act === 1 && beat.state === 'beg') curseNewSlave();
  else if (game.act === 1 && game.hasKnife) stabGuard();
  else if (game.act === 2) strike(commander);
  else if (game.act === 4) strike(vizier);
  else if (game.act === 3) shout();
}

// طعنة في الضهر: لازم تكون قريب منه وهو باصص بعيد عنك
function stabGuard() {
  if (game.guardDead || game.strikeTimer > 0) return;
  game.strikeTimer = 0.6;
  const d = player.position.distanceTo(guard.position);
  if (d > 2.5) {
    say('إنت', 'لازم أقرّب أكتر.', 2);
    return;
  }
  const toGuard = new THREE.Vector3().subVectors(guard.position, player.position).normalize();
  const guardLook = new THREE.Vector3(Math.sin(guard.rotation.y), 0, Math.cos(guard.rotation.y));
  // لو إنت قدامه (بيبص عليك) مش هتقدر تغدر بيه
  if (guardLook.dot(toGuard) < -0.15) {
    game.hp = Math.max(1, game.hp - 12);
    updateHud();
    Sound.hurt();
    say('الحارس', pickLine(LINES.guardHit), 3);
    return;
  }
  game.guardDead = true;
  game.kills++;
  Sound.hit();
  startFall(guard);
  el.actionBtn.classList.add('hide');
  say('', 'الحارس وقع. ومحدش سأل عنه.', 4);
  // الزحمة بتتكلم في اللي حصل
  setTimeout(function () {
    say('واحد من الناس', pickLine(LINES.crowdShock), 3.4);
  }, 4200);
  // وبعدها حد جديد بيدخل ياخد مكانه
  setTimeout(startReplaceBeat, 2600);
  updateHud();
}

function shout() {
  if (game.shoutCount >= 3) return;
  game.shoutCount++;
  say('إنت', pickLine(LINES.player), 4.2);
  Sound.shout();
  slaves.forEach((s, i) => {
    s.userData.flinch = 0.6;
    if (Math.random() < 0.5) setTimeout(() => say('عبد', pickLine(LINES.slaves), 2.2), 900 + i * 200);
  });
  updateHud();
  if (game.shoutCount >= 3) setTimeout(meetVizier, 1800);
}

function strike(enemy) {
  if (game.strikeTimer > 0) return;
  game.strikeTimer = 0.55;
  const d = player.position.distanceTo(enemy.position);
  if (d > 2.6) {
    say('إنت', 'قرب شوية. الضرب من بعيد مش بيمسك.', 2.4);
    return;
  }
  game.enemyHp -= SETTINGS.strikeDamage;
  Sound.hit();
  hitPerson(enemy, player.position.x, player.position.z, 0.6);
  enemy.position.x += (enemy.position.x - player.position.x) * 0.12;
  if (game.enemyHp <= 0) {
    game.enemyHp = 0;
    updateHud();
    if (game.act === 2) {
      say('القائد', '... كنت فاكر إنك مش هتقدر.', 3);
      game.busy = true;
      setTimeout(becomeKing, 2600);
    } else if (game.act === 4) {
      say('الوزير', '... ده مش عدل.', 2.5);
      game.busy = true;
      setTimeout(finishSlice, 2600);
    }
  } else {
    updateHud();
  }
}


/* ============================================================
   ٧) اللوب
   ============================================================ */

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w > h ? 56 : 70;      // في العرض الأفقي نوسّع الرؤية
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));

const clock = new THREE.Clock();
let wallHeight = 0;

// الضربة: ارتداد لورا + ارتجاف + وقعة
const HIT_TIME = 0.45;

function hitPerson(person, fromX, fromZ, power) {
  if (!person || !person.userData) return;
  const dx = person.position.x - fromX;
  const dz = person.position.z - fromZ;
  const d = Math.hypot(dx, dz) || 1;
  person.userData.hitT = HIT_TIME;
  person.userData.kx = (dx / d) * (power || 0.45);
  person.userData.kz = (dz / d) * (power || 0.45);
}

// الوقعة: الحارس بيلف على ضهره على الأرض
function startFall(person) {
  person.userData.fallT = 0.5;
}

function updateHits(dt) {
  const people = [player, guard, commander, vizier];
  if (beat.slave) people.push(beat.slave);
  for (let i = 0; i < slaves.length; i++) people.push(slaves[i]);
  for (let i = 0; i < crowd.length; i++) people.push(crowd[i].mesh);

  for (let i = 0; i < people.length; i++) {
    const p = people[i];
    const u = p.userData;
    if (!u) continue;

    // وقعة
    if (u.fallT > 0) {
      u.fallT = Math.max(0, u.fallT - dt);
      const k = 1 - u.fallT / 0.5;
      p.rotation.x = -1.5 * k;
      p.position.y = 0.05 + 0.23 * k;
      if (u.fallT === 0) p.rotation.x = -1.5;
      continue;
    }

    // ارتداد وارتجاف
    if (u.hitT > 0) {
      u.hitT = Math.max(0, u.hitT - dt);
      const k = u.hitT / HIT_TIME;
      p.position.x += u.kx * dt * 3.2 * k;
      p.position.z += u.kz * dt * 3.2 * k;
      p.rotation.z = Math.sin(k * 20) * 0.2 * k;
      if (u.hitT === 0) p.rotation.z = 0;
    }
  }
}

// الناس مابتمشيش في بعض: كل واحد له جسم، ولو دخلوا في بعض بيتزقوا برّه
const BODY_R = 0.62;

function separatePeople() {
  const p = player.position;
  const others = [guard, commander, vizier];
  for (let i = 0; i < others.length; i++) {
    const o = others[i];
    if (!o.visible) continue;
    pushApart(p, o.position, BODY_R * 2, 0.65, true);
  }
  for (let i = 0; i < slaves.length; i++) {
    if (slaves[i].visible) pushApart(p, slaves[i].position, BODY_R * 2, 0.65, true);
  }
  for (let i = 0; i < crowd.length; i++) {
    pushApart(p, crowd[i].mesh.position, BODY_R * 1.9, 0.6, true);
  }
  // العبد الجديد كمان: ميمشيش في اللاعب
  if (beat.slave) pushApart(p, beat.slave.position, BODY_R * 2, 0.65, true);
}

// بتزق أول واحد برّه التاني. لو both، الاتنين بيتزقوا.
function pushApart(a, b, minDist, strength, onlyA) {
  const dx = a.x - b.x, dz = a.z - b.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.0001 || d >= minDist) return;
  const push = (minDist - d) * (strength || 0.5);
  const nx = dx / d, nz = dz / d;
  a.x += nx * push;
  a.z += nz * push;
  if (!onlyA) { b.x -= nx * push; b.z -= nz * push; }
}

// اللاعب مابيعديش في الحيطة ولا في المنصة
function blockSolids(pos, r) {
  for (let i = 0; i < SOLIDS.length; i++) {
    const b = SOLIDS[i];
    const dx = pos.x - b.x, dz = pos.z - b.z;
    const ox = b.hw + r - Math.abs(dx);
    const oz = b.hd + r - Math.abs(dz);
    if (ox > 0 && oz > 0) {
      if (ox < oz) pos.x += (dx >= 0 ? ox : -ox);
      else pos.z += (dz >= 0 ? oz : -oz);
    }
  }
}

// حركة الزحمة: رايح جاي على مساره، وبيتحرك بالرجلين
function moveCrowd(dt) {
  for (let i = 0; i < crowd.length; i++) {
    const c = crowd[i];
    const target = c.dir > 0 ? c.lane[1] : c.lane[0];
    const m = c.mesh.position;
    const dx = target[0] - m.x, dz = target[1] - m.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.6) {
      c.dir = -c.dir;                       // وصل الآخر: يلف ويرجع
    } else {
      const step = Math.min(d, c.speed * dt);
      m.x += (dx / d) * step;
      m.z += (dz / d) * step;
      c.mesh.rotation.y = Math.atan2(dx, dz);
      c.walk += dt * 7;
      animateWalk(c.mesh, true, c.walk);
    }
    // مابيخشوش في بعض ولا في اللاعب
    for (let j = 0; j < crowd.length; j++) {
      if (j === i) continue;
      pushApart(m, crowd[j].mesh.position, BODY_R * 1.7, 0.5, true);
    }
    pushApart(m, player.position, BODY_R * 1.8, 0.4, true);
    blockSolids(m, 0.45);
  }
}

// بتحط طوبة رقم n في الحيطة (نفس المكان كل مرة، عشان الاستكمال يطلع زي الأصل)
function placeWallBrick(n) {
  if (!n || n < 1) return;
  wallHeight += 0.34;
  const b = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.3, 0.42),
    new THREE.MeshStandardMaterial({ color: C.brick, roughness: .95 })
  );
  const row = Math.floor((n - 1) / 5);
  const col = (n - 1) % 5;
  b.position.set(-1.3 + col * 0.66, 0.16 + row * 0.31, 0);
  b.castShadow = true;
  b.receiveShadow = true;
  wallGroup.add(b);
}

function update(dt) {
  // الوقت
  game.strikeTimer = Math.max(0, game.strikeTimer - dt);


  /* ---- الحركة ---- */
  if (!game.busy) {
    const { ix, iy } = inputVector();
    const sp = SETTINGS.playerSpeed;
    if (ix || iy) {
      player.position.x += ix * sp * dt;
      player.position.z += iy * sp * dt;
      const targetRot = Math.atan2(ix, iy);
      let diff = targetRot - player.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.rotation.y += diff * Math.min(1, dt * 12);
      // مشية بسيطة
      player.position.y = Math.abs(Math.sin(performance.now() / 110)) * 0.06;
    } else {
      player.position.y += (0 - player.position.y) * Math.min(1, dt * 8);
    }
    // حدود الساحة
    player.position.x = Math.max(-17, Math.min(17, player.position.x));
    player.position.z = Math.max(-15.5, Math.min(17, player.position.z));
    // الحيطة والمنصة والناس
    blockSolids(player.position, 0.55);
    separatePeople();
  }

  /* ---- الضربات: ارتداد وارتجاف ---- */
  updateHits(dt);

  /* ---- مشهد خد مكانه ---- */
  updateBeat(dt);

  /* ---- الزحمة: ناس بتمشي في مساراتها ---- */
  moveCrowd(dt);

  /* ---- الفصل الأول: شيل ونزّل ---- */
  if (game.act === 1 && !game.busy) {
    const dPile = player.position.distanceTo(pile.position);
    const dDrop = player.position.distanceTo(dropZone.position);

    if (!game.carrying && dPile < 2.2) {
      game.carrying = true;
      carriedBrick.visible = true;
      Sound.pickup();
    }
    if (game.carrying && dDrop < 2.6) {
      game.carrying = false;
      carriedBrick.visible = false;
      game.bricks++;
      Sound.drop();
      if (game.act >= 1) saveProgress();
      // الحيطة بتعلى
      placeWallBrick(game.bricks);
      updateHud();
      if (game.bricks >= SETTINGS.bricksNeeded) {
        game.busy = true;
        say('الحارس', 'أهو ده اللي أنا بقوله. اشتغلت. يعني ممكن تشتغل. يعني إنت مش غبي، إنت بس كسول.', 4.5);
        setTimeout(startMission, 3400);
      }
    }

    // الحارس بيشتم كل شوية — ولو مات بيسكت
    game.guardTimer -= dt;
    if (game.guardDead) game.guardTimer = 999;
    if (game.guardTimer <= 0) {
      game.guardTimer = 8 + Math.random() * 4;
      say('الحارس', pickLine(LINES.guard), 4.4);
      Sound.voice();
    }

    // ---- السكينة: لو قربت منها بتاخدها ----
    if (!game.hasKnife && !game.guardDead && player.position.distanceTo(knife.position) < 1.7) {
      game.hasKnife = true;
      knife.visible = false;
      Sound.pickup();
      el.actionBtn.textContent = 'اضرب';
      el.actionBtn.classList.remove('hide');
      say('', 'شفت السكينة في إيده. خدتها.', 3.2);
    }

    // ---- الحارس بيلف، ولو وقفت عن الشغل بييجي يضربك بالعصا ----
    if (game.guardDead) game.idleT = 0;
    const movedNow = Math.hypot(player.position.x - game.lastPx, player.position.z - game.lastPz) > 0.012;
    game.lastPx = player.position.x;
    game.lastPz = player.position.z;
    if (movedNow) game.idleT = 0; else game.idleT += dt;

    const toPlayer = new THREE.Vector3().subVectors(player.position, guard.position);
    const dGuard = toPlayer.length();

    if (game.idleT > SETTINGS.idleLimit && dGuard < 16) game.guardMode = 'beat';
    if (game.idleT === 0) game.guardMode = 'patrol';

    if (game.guardMode === 'beat') {
      pushApart(guard.position, player.position, 1.65, 0.5, false);
      guard.rotation.y = Math.atan2(toPlayer.x, toPlayer.z);
      if (dGuard > 1.8) {
        toPlayer.normalize();
        guard.position.x += toPlayer.x * 3.9 * dt;
        guard.position.z += toPlayer.z * 3.9 * dt;
        animateWalk(guard, true, performance.now() / 130);
      } else {
        animateWalk(guard, false, 0);
        game.guardHitTimer -= dt;
        if (game.guardHitTimer <= 0) {
          game.guardHitTimer = SETTINGS.stickEvery;
          swingStick(guard);
          Sound.hit();
          hitPerson(player, guard.position.x, guard.position.z, 0.55);
          game.hp = Math.max(0, game.hp - SETTINGS.stickDamage);
          updateHud();
          if (game.hp <= 0) {
            // مش بتموت من الضرب: بترجع تقف على رجلك
            game.hp = 35;
            updateHud();
            say('الحارس', 'قوم. مش هتخلص بالسهولة دي. شيل الطوب.', 3.4);
          } else {
            say('الحارس', pickLine(['يلا يا عبد، يلا يا كلب.', 'إنت واقف ليه؟ إيدك مش بتشتغل، أنا هشغلها.'].concat(LINES.guard)), 3.2);
          }
        }
      }
    } else {
      // بيلف على نقطتين ويبص حواليه
      const wp = GUARD_WAYPOINTS[game.guardWp % GUARD_WAYPOINTS.length];
      const dir = new THREE.Vector3(wp[0] - guard.position.x, 0, wp[1] - guard.position.z);
      if (dir.length() < 0.7) {
        game.guardWp++;
      } else {
        dir.normalize();
        guard.position.x += dir.x * 1.5 * dt;
        guard.position.z += dir.z * 1.5 * dt;
        guard.rotation.y = Math.atan2(dir.x, dir.z);
        animateWalk(guard, true, performance.now() / 130);
      }
    }
  }

  /* ---- الفصل التاني: اقتل القائد ---- */
  if (game.act === 2 && !game.busy) {
    // القائد بيقرب منك
    const dir = new THREE.Vector3().subVectors(player.position, commander.position);
    const dist = dir.length();
    if (dist > 1.9) {
      dir.normalize();
      commander.position.x += dir.x * 1.5 * dt;
      commander.position.z += dir.z * 1.5 * dt;
      commander.rotation.y = Math.atan2(dir.x, dir.z);
    }
    pushApart(commander.position, player.position, 1.65, 0.5, false);
    game.enemyHitTimer -= dt;
    if (dist < 2.4 && game.enemyHitTimer <= 0) {
      game.enemyHitTimer = SETTINGS.enemyHitEvery;
      game.hp -= 12 * SETTINGS.difficulty;
      Sound.hurt();
      updateHud();
      if (game.hp <= 0) {
        game.hp = 0;
        game.state = 'end';
        clearProgress();
        el.endTitle.textContent = 'متت';
        el.endLine.textContent = 'القائد قتلك. زي ما هو متوقع. جرّب تاني واقرب منه بسرعة.';
        el.endBricks.textContent = game.bricks;
        el.endKills.textContent = game.kills;
        el.endRank.textContent = 'عبد';
        el.hud.classList.add('hide');
        el.sub.classList.add('hide');
        el.actionBtn.classList.add('hide');
        el.end.classList.remove('hide');
      }
    }
  }

  /* ---- الفصل التالت: الملك ---- */
  if (game.act === 3) {
    slaves.forEach((s, i) => {
      const t = performance.now() / 1000 + s.userData.phase;
      s.position.z = -6 + Math.sin(t * 0.5) * 5;
      s.position.x = -6 + i * 4 + Math.cos(t * 0.5) * 1.2;
      s.rotation.y = Math.atan2(Math.cos(t * 0.5), Math.sin(t * 0.5));
      if (s.userData.flinch > 0) {
        s.userData.flinch -= dt;
        s.rotation.z = Math.sin(s.userData.flinch * 30) * 0.12;
      } else {
        s.rotation.z = 0;
      }
    });
  }

  /* ---- الفصل الرابع: الوزير ---- */
  if (game.act === 4 && !game.busy) {
    const dir = new THREE.Vector3().subVectors(player.position, vizier.position);
    const dist = dir.length();
    if (dist > 1.8) {
      dir.normalize();
      vizier.position.x += dir.x * 1.7 * dt;
      vizier.position.z += dir.z * 1.7 * dt;
      vizier.rotation.y = Math.atan2(dir.x, dir.z);
    }
    pushApart(vizier.position, player.position, 1.65, 0.5, false);
    game.enemyHitTimer -= dt;
    if (dist < 2.4 && game.enemyHitTimer <= 0) {
      game.enemyHitTimer = SETTINGS.enemyHitEvery;
      game.hp -= 14 * SETTINGS.difficulty;
      Sound.hurt();
      updateHud();
      if (game.hp <= 0) {
        game.hp = 0;
        game.state = 'end';
        el.endTitle.textContent = 'متت';
        el.endLine.textContent = 'الوزير مسحك من على العرش. هو بيعمل كده كل مرة.';
        el.endBricks.textContent = game.bricks;
        el.endKills.textContent = game.kills;
        el.endRank.textContent = 'ملك مؤقت';
        el.hud.classList.add('hide');
        el.sub.classList.add('hide');
        el.actionBtn.classList.add('hide');
        el.end.classList.remove('hide');
      }
    }
  }

  /* ---- الكاميرا ---- */
  // كاميرا تصوير للتجربة بس (مش مستخدمة في اللعب)
  if (photoCam) {
    camera.position.set(photoCam.p[0], photoCam.p[1], photoCam.p[2]);
    camera.lookAt(photoCam.t[0], photoCam.t[1], photoCam.t[2]);
    return;
  }
  // على العرش الكاميرا تبعد شوية عشان تشوف الملك والعبيد اللي قدامه
  const onThrone = game.act === 3;
  const wide = window.innerWidth > window.innerHeight;   // شاشة أفقية
  const camTargetY = onThrone ? 8.2 : (wide ? 7.4 : SETTINGS.cameraHeight);
  const camBack = onThrone ? 11.8 : (wide ? 10.6 : SETTINGS.cameraBack);
  // بنحسب مكان الكاميرا المطلوب، وبعدين نحبسه جوه الساحة (مش تخش في حيطة)
  const wantX = player.position.x;
  const wantZ = player.position.z + camBack;
  camera.position.x += (Math.max(-16.5, Math.min(16.5, wantX)) - camera.position.x) * Math.min(1, dt * 4);
  camera.position.z += (Math.max(-16, Math.min(16.4, wantZ)) - camera.position.z) * Math.min(1, dt * 4);
  camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 4);
  camera.position.y = Math.max(3.2, camera.position.y);
  camera.lookAt(player.position.x, player.position.y + 1.5, player.position.z - (onThrone ? 8 : 8));

  // الشمس بتتحرك شوية مع اللاعب عشان الظل يفضل حواليه
  sun.position.set(player.position.x + 9, 16, player.position.z + 7);
  sun.target.position.copy(player.position);
  sun.target.updateMatrixWorld();
}

const lastWalk = { x: 0, z: 0 };
let walkT = 0;

function loop() {
  const dt = Math.min(0.05, clock.getDelta());
  if (game.state === 'play') update(dt);

  // مشية اللاعب: بندوّر الرجلين والدراعين لما بيمشي
  const moved = Math.hypot(player.position.x - lastWalk.x, player.position.z - lastWalk.z) > 0.004;
  lastWalk.x = player.position.x;
  lastWalk.z = player.position.z;
  if (moved) walkT += dt * 8;
  animateWalk(player, moved, walkT);

  // بره اللعب مفيش مايك
  if (game.state !== 'play' && Mic.on) Mic.stop();

  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}


/* ============================================================
   الصوت — كله متولد من الكود
   ============================================================ */

const Sound = {
  ac: null,
  init() {
    if (this.ac) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ac = new AC();
    this.master = this.ac.createGain();
    this.master.gain.value = 0.4;
    this.master.connect(this.ac.destination);
  },
  tone(freq, dur, type, vol, slideTo) {
    if (!this.ac) return;
    const t = this.ac.currentTime;
    const o = this.ac.createOscillator();
    const g = this.ac.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.02);
  },
  pickup() { this.tone(300, 0.1, 'triangle', 0.07, 420); },
  drop()   { this.tone(150, 0.16, 'sine', 0.12, 90); },
  hit()    { this.tone(220, 0.14, 'square', 0.09, 90); this.tone(110, 0.2, 'sawtooth', 0.06, 60); },
  hurt()   { this.tone(180, 0.2, 'sawtooth', 0.08, 70); },
  shout()  { this.tone(320, 0.3, 'sawtooth', 0.09, 180); },
  voice()  { this.tone(240, 0.12, 'square', 0.04, 200); },
};



/* ============================================================
   الحفظ والإعدادات والقوايم
   ============================================================ */

// تخزين صغير على التليفون: التقدم، الصوت، الصعوبة
const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem('toob.' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  },
  set(key, value) { try { localStorage.setItem('toob.' + key, JSON.stringify(value)); } catch (e) {} },
  del(key) { try { localStorage.removeItem('toob.' + key); } catch (e) {} },
};

const SAVE_KEY = 'save';

// بنحفظ بعد كل فصل، عشان "استمر" يرجعه لنفس المكان
function saveProgress() {
  Store.set(SAVE_KEY, { act: game.act, bricks: game.bricks, kills: game.kills, hp: game.hp, guardDead: !!game.guardDead, hasKnife: !!game.hasKnife });
  refreshContinue();
}

function clearProgress() {
  Store.del(SAVE_KEY);
  refreshContinue();
}

// زرار "استمر" بيظهر بس لو فيه حاجة محفوظة
function refreshContinue() {
  const s = Store.get(SAVE_KEY, null);
  el.continueBtn.classList.toggle('hide', !s || !(s.act >= 2 || s.bricks > 0 || s.guardDead));
}

// بيرجع اللعب من الفصل اللي كان فيه
function resumeGame() {
  const s = Store.get(SAVE_KEY, null);
  if (!s || !(s.act >= 2 || s.bricks > 0 || s.guardDead)) return false;
  begin(true);                       // من غير الكلام الافتتاحي
  // الفصل الأول: نرجّع الطوب اللي شيله والحيطة زي ما كانت
  if (s.act <= 1) {
    game.bricks = s.bricks || 0;
    for (let i = 1; i <= game.bricks; i++) placeWallBrick(i);
    if (s.guardDead) {
      game.guardDead = true;
      game.kills = s.kills || 0;
      game.hasKnife = true;
      guard.visible = false;
      guard.position.y = 0.28;
      guard.rotation.x = -1.5;
      knife.visible = false;
      el.actionBtn.classList.remove('hide');
      setTimeout(function () { startReplaceBeat(); }, 900);
    }
    updateHud();
    return true;
  }
  game.bricks = s.bricks || 0;
  game.kills = s.kills || 0;
  game.hp = Math.max(35, s.hp || SETTINGS.playerHp);
  startMission();
  if (s.act >= 3) { commander.visible = false; game.enemyHp = 0; becomeKing(); }
  if (s.act >= 4) meetVizier();
  updateHud();
  return true;
}

// ---------- الصوت ----------
function applySound() {
  const on = Store.get('sound', true);
  Voice.muted = !on;
  if (!on) Voice.stop();
  if (Sound.master) Sound.master.gain.value = on ? 0.4 : 0;
  el.soundToggle.classList.toggle('on', on);
  el.soundToggle.setAttribute('aria-checked', on ? 'true' : 'false');
}

// ---------- الصعوبة ----------
function applyDifficulty() {
  const d = Store.get('difficulty', 1);
  SETTINGS.difficulty = d;
  Array.prototype.forEach.call(el.diffSeg.children, function (btn) {
    btn.classList.toggle('on', Number(btn.getAttribute('data-diff')) === d);
  });
}

// ---------- فتح وقفل الشاشات ----------
function showScreen(name) {
  ['menu', 'how', 'settings', 'end'].forEach(function (k) {
    el.screens[k].classList.toggle('hide', k !== name);
  });
  if (name) game.state = 'menu';
}

function closeScreens() {
  ['menu', 'how', 'settings', 'end'].forEach(function (k) { el.screens[k].classList.add('hide'); });
}

el.howBtn.addEventListener('click', function () { showScreen('how'); });
el.settingsBtn.addEventListener('click', function () { showScreen('settings'); });
el.menuBtn.addEventListener('click', function () { showScreen('menu'); refreshContinue(); });
el.pauseBtn.addEventListener('click', function () {
  if (game.state === 'play') { game.state = 'menu'; Mic.stop(); showScreen('menu'); refreshContinue(); }
});
Array.prototype.forEach.call(document.querySelectorAll('.close-panel'), function (btn) {
  btn.addEventListener('click', function () {
    el.screens.how.classList.add('hide');
    el.screens.settings.classList.add('hide');
    if (game.state === 'menu') showScreen('menu');
  });
});
el.continueBtn.addEventListener('click', function () { if (!resumeGame()) begin(); });
el.soundToggle.addEventListener('click', function () {
  Store.set('sound', !Store.get('sound', true));
  applySound();
});
Array.prototype.forEach.call(el.diffSeg.children, function (btn) {
  btn.addEventListener('click', function () {
    Store.set('difficulty', Number(btn.getAttribute('data-diff')));
    applyDifficulty();
  });
});
el.clearSave.addEventListener('click', function () { clearProgress(); });


/* ============================================================
   تشغيل
   ============================================================ */

function begin(silent) {
  Sound.init();
  Voice.init();
  applySound();
  Mic.tries = 0;
  Mic.stop();
  closeScreens();
  el.micBtn.classList.remove('hide');
  if (Sound.ac && Sound.ac.state === 'suspended') Sound.ac.resume();
  resize();
  resetGame(silent);
}

el.playBtn.addEventListener('click', function () { begin(); });
el.againBtn.addEventListener('click', function () { begin(); });
applySound();
applyDifficulty();
refreshContinue();
window.addEventListener('pointerdown', () => { Voice.init(); Sound.init(); if (Sound.ac && Sound.ac.state === 'suspended') Sound.ac.resume(); }, { once: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) endStick(); });

resize();
camera.position.set(0, SETTINGS.cameraHeight, 5 + SETTINGS.cameraBack);
camera.lookAt(0, 1, 0);
requestAnimationFrame(loop);

// أدوات للتجربة من الكونسول
window.game = game;
let photoCam = null;
window.DBG = {
  cam: (px, py, pz, tx, ty, tz) => { photoCam = { p: [px, py, pz], t: [tx, ty, tz] }; },
  camOff: () => { photoCam = null; },
  act: (n) => { if (n === 2) startMission(); else if (n === 3) becomeKing(); else if (n === 4) meetVizier(); },
  pos: () => player.position,
  state: () => ({ act: game.act, hp: game.hp, bricks: game.bricks, carrying: game.carrying, enemyHp: game.enemyHp, kills: game.kills, state: game.state }),
  teleport: (x, z) => player.position.set(x, 0, z),
  hurtEnemy: (n) => { game.enemyHp -= n; updateHud(); },
  // بنحرك منطق اللعبة من غير ما نستنى الرسم (للتجربة الآلية بس)
  tick: (n, dt) => { for (let i = 0; i < (n || 1); i++) update(dt || 0.05); },
  say: (who, text) => say(who, text, 30),
  voice: (text) => ({ src: VOICE[text] || null, secs: Voice.play(text) }),
  voiceCount: () => Object.keys(VOICE).length,
  mic: (text) => Mic.reply(Array.isArray(text) ? text : [text]),   // نجرب الرد من غير مايك
  match: (text) => matchTalk(text),
  micUI: (on) => (on ? Mic.start() : Mic.stop()),
  micLevel: (v) => Mic.setLevel(v),
  micListening: () => Mic.on,
  micBtn: () => Mic.toggle(),
  speech: () => ({ cur: Speech.cur ? Speech.cur.text : null, q: Speech.queue.length, last: Speech.last }),
  guard: () => ({ mode: game.guardMode, idle: +game.idleT.toFixed(1), pos: guard.position.toArray().map(v => +v.toFixed(2)), hp: game.hp }),
  micOverlay: () => !el.micWrap.classList.contains('hide'),
};
