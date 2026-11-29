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
  cameraHeight: 6.2,       // ارتفاع الكاميرا
  cameraBack: 7.4,         // بعد الكاميرا وراك

  // ---------- الصعوبة ----------
  difficulty: 1,           // 1 = عادي | 1.5 = صعب | 0.7 = سهل
  bricksNeeded: 6,         // كام طوبة تخلص بيهم الشغل
  playerHp: 100,
  strikeDamage: 34,        // الضربة الواحدة
  enemyHitEvery: 1.5,      // كل قد إيه العدو بيضرب
  idleLimit: 2.5,          // توقف كام ثانية قبل ما الحارس يزهق وييجي يضربك
  stickEvery: 1.0,         // كل قد إيه العصاية بتنزل
  stickDamage: 6,          // الضربة بتاخد كام من صحتك

  // ---------- الألوان ----------
  colors: {
    sky: 0x1a1208,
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

const scene = new THREE.Scene();
scene.background = new THREE.Color(C.sky);
scene.fog = new THREE.Fog(C.sky, 20, 60);

const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 200);

// شمس
const sun = new THREE.DirectionalLight(0xffcf9b, 1.12);
sun.position.set(9, 16, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -22;
sun.shadow.camera.right = 22;
sun.shadow.camera.top = 22;
sun.shadow.camera.bottom = -22;
scene.add(sun);

scene.add(new THREE.HemisphereLight(0x8fb2e8, 0x6b4a25, 0.45));
scene.add(new THREE.AmbientLight(0xffc98a, 0.12));

// الأرض
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(140, 140),
  new THREE.MeshStandardMaterial({ color: C.sand, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// حيطة الطوب اللي بتتبني
const wallGroup = new THREE.Group();
scene.add(wallGroup);

// حيطان الساحة
function addWall(x, z, w, d, h) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: C.mudbrick, roughness: .95 })
  );
  m.position.set(x, h / 2, z);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}
addWall(0, -18, 40, 1.2, 4.5);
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

// هرم بعيد
const pyramid = new THREE.Mesh(
  new THREE.ConeGeometry(34, 26, 4),
  new THREE.MeshStandardMaterial({ color: 0x7d6444, roughness: 1 })
);
// جبال بعيدة في الخلف — سيلويت بسيط يقفل الأفق
[
  [-44, -56, 30, 24],
  [8, -62, 42, 30],
  [48, -54, 26, 20],
].forEach(function (m) {
  const hill = new THREE.Mesh(
    new THREE.ConeGeometry(m[2], m[3], 4),
    new THREE.MeshStandardMaterial({ color: 0x7a5b3a, roughness: 1, flatShading: true })
  );
  hill.position.set(m[0], m[3] / 2 - 1, m[1]);
  hill.rotation.y = Math.PI / 4;
  scene.add(hill);
});

pyramid.position.set(-18, 12, -44);
pyramid.rotation.y = Math.PI / 4;
scene.add(pyramid);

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
    shoulder.position.set(side * 0.43, 1.12, 0);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.22), skinMat);
    arm.position.y = -0.28;
    arm.castShadow = true;
    shoulder.add(arm);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.22), skinMat);
    hand.position.y = -0.62;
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
  const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.09), hairMat);
  fringe.position.set(0, 1.53, 0.24);
  g.add(fringe);

  // عينين وبق قدام وشه
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.04), darkMat);
    eye.position.set(side * 0.12, 1.44, 0.25);
    g.add(eye);
  });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.04), darkMat);
  mouth.position.set(0, 1.29, 0.25);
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
    const stick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6),
      new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 1, flatShading: true })
    );
    stick.position.set(0.52, 1.0, 0.12);
    stick.rotation.z = -0.22;
    stick.castShadow = true;
    g.add(stick);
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
const guard = makePerson({ color: C.guard, bodyH: 1.3, stick: true });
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
const commander = makePerson({ color: C.commander, bodyH: 1.35, stick: true });
commander.position.set(0, 0, -11);
commander.visible = false;
scene.add(commander);

// الوزير
const vizier = makePerson({ color: C.vizier, bodyH: 1.4, crown: true });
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
    new THREE.BoxGeometry(0.07, 0.46, 0.13),
    new THREE.MeshStandardMaterial({ color: 0xcfd3d6, metalness: .35, roughness: .45, flatShading: true })
  );
  blade.position.y = 0.24;
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.2, 0.11),
    new THREE.MeshStandardMaterial({ color: 0x5a3a1e, roughness: 1, flatShading: true })
  );
  grip.position.y = -0.1;
  knife.add(blade);
  knife.add(grip);
  knife.rotation.z = Math.PI / 2;      // مرمية على الأرض
  knife.position.set(2.6, 0.1, 4.6);
  scene.add(knife);
}

// زحمة: ناس بتمشي في دواير حوالين الساحة
const crowd = [];
for (let i = 0; i < 14; i++) {
  const person = makePerson({
    color: [0xb5651d, 0x2f4470, 0x6b4b8a, 0x8d5a2b, 0x2f6b4f][i % 5],
    bodyH: 0.95 + (i % 3) * 0.05,
  });
  scene.add(person);
  crowd.push({
    mesh: person,
    t: (i / 14) * Math.PI * 2,
    speed: 0.28 + (i % 3) * 0.05,
    cx: (i % 2 ? -7 : 7) + (i % 4),
    cz: -4 + (i % 5) * 2.2,
    r: 2.8 + (i % 4) * 1.2,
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
  subTimer: 0,
  busy: false,          // وقت الكلام/المشهد ممنوع تتحرك
};

const el = {
  hud: document.getElementById('hud'),
  actPill: document.getElementById('actPill'),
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
  micBars: document.getElementById('micbars'),
  micHeard: document.getElementById('micheard'),
  playBtn: document.getElementById('playBtn'),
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
  { id: 'thanks', words: ['شكرا', 'تسلم', 'ربنا', 'جزاك'] },
  { id: 'king',   words: ['ملك', 'العرش', 'عرش'] },
  { id: 'why',    words: ['ليه', 'ازاي', 'لماذا'] },
];

// بيشيل التشكيل ويوحّد الحروف عشان المقارنة تبقى سهلة
function normalizeAr(s) {
  return String(s)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064Aa-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// بيرجع نوع الكلام (threat / insult / ...) أو null لو مفهمش حاجة
function matchTalk(raw) {
  const words = normalizeAr(raw).split(' ').filter(Boolean);
  for (let i = 0; i < INTENTS.length; i++) {
    const list = INTENTS[i].words;
    for (let j = 0; j < list.length; j++) {
      const k = normalizeAr(list[j]);
      for (let w = 0; w < words.length; w++) {
        const word = words[w];
        if (word === k || word.indexOf(k) === 0 || (k.length > 4 && word.indexOf(k) > -1)) {
          return INTENTS[i].id;
        }
      }
    }
  }
  return null;
}

const Mic = {
  on: false,        // المايك فاتح ومستني
  auto: true,       // بيشتغل لوحده — مفيش زرار
  speaking: false,  // سمع صوته
  tries: 0,         // كام مرة فشل ورا بعض
  armTimer: 0, maxTimer: 0, closeTimer: 0,

  supported() {
    return !!(window.AndroidMic && window.AndroidMic.available && window.AndroidMic.available());
  },

  // بيجهّز المايك ويستنى. بيتنادى أول اللعب وبعد كل جملة.
  armSoon(delay) {
    clearTimeout(Mic.armTimer);
    Mic.armTimer = setTimeout(Mic.arm, delay || 400);
  },

  arm() {
    if (!Mic.auto || Mic.on) return;
    if (game.state !== 'play') return;
    if (!Mic.supported()) { Mic.giveUp(); return; }
    // بيتسلح على طول، حتى لو فيه جملة صوتية بتتكلم — ولو سمع صوته هو
    // بنرمي النتيجة في onResult بدل ما نرد عليها
    Mic.on = true;
    Mic.speaking = false;
    try {
      window.AndroidMic.start();
    } catch (e) {
      Mic.on = false;
      Mic.armSoon(1200);
      return;
    }
    clearTimeout(Mic.maxTimer);
    // لو سكت كتير، بنقفل ونفتح تاني
    Mic.maxTimer = setTimeout(function () {
      if (Mic.on && !Mic.speaking) Mic.restart(0);
    }, 8000);
  },

  restart(delay) {
    clearTimeout(Mic.maxTimer);
    if (Mic.on) { try { window.AndroidMic.stop(); } catch (e) {} }
    Mic.on = false;
    Mic.speaking = false;
    Mic.hideOverlay();
    Mic.armSoon(delay);
  },

  // المايك وقف خالص (إذن أو مفيش خدمة) — بيظهر زرار صغير عشان يرجع
  // المايك وقع (إذن أو مفيش خدمة): بيسكت لوحده من غير أي زرار.
  // الطريق الوحيد إنه يرجع: تقفل اللعبة وتفتحها تاني — وأول ما تفتح بيتسلح لوحده.
  giveUp() {
    Mic.auto = false;
    clearTimeout(Mic.maxTimer);
    if (Mic.on) { try { window.AndroidMic.stop(); } catch (e) {} }
    Mic.on = false;
    Mic.hideOverlay();
  },

  disarm() {
    Mic.auto = false;
    clearTimeout(Mic.maxTimer);
    if (Mic.on) { try { window.AndroidMic.stop(); } catch (e) {} }
    Mic.on = false;
    Mic.hideOverlay();
  },

  // الشريط بيظهر لوحده أول ما يسمع صوته (زي الواتس)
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

  reply(text) {
    const kingStage = game.act >= 3;
    const pool = kingStage ? TALK_BACK.vizier : TALK_BACK.guard;
    const id = text ? matchTalk(text) : null;
    Mic.talkCount = (Mic.talkCount || 0) + 1;
    let list = (id && pool[id]) ? pool[id] : pool.dismiss;
    // لو كتر الكلام من غير طلب واضح، الحارس بيقفل الموضوع
    if (!kingStage && !id && pool.tooMuch && Mic.talkCount >= 3) list = pool.tooMuch;
    say(kingStage ? 'الوزير' : 'الحارس', pickLine(list), 5.5);
  },
};

// الأندرويد بينده على الدوال دي
window.MicBridge = {
  onStart() { Mic.tries = 0; },                    // جاهز، مستني يتكلم
  onLevel(v) {
    if (!Mic.on) return;
    if (v > 0.10) {
      if (!Mic.speaking) { Mic.speaking = true; Mic.showOverlay('اتكلم...'); }
      Mic.setLevel(v);
    } else if (Mic.speaking) {
      Mic.setLevel(v * 0.6);
    }
  },
  onEnd() { if (Mic.on) Mic.showOverlay('لحظة...'); },
  onPartial(t) { if (Mic.on && t) { Mic.speaking = true; Mic.showOverlay(t); } },
  onResult(t) {
    Mic.on = false;
    clearTimeout(Mic.maxTimer);
    const v = Voice.cur;
    if (v && !v.paused && !v.ended && v.currentTime > 0) {
      Mic.hideOverlay();
      Mic.armSoon(300);
      return;
    }
    Mic.showOverlay(t || '...');
    if (t) Mic.reply(t);
    clearTimeout(Mic.closeTimer);
    Mic.closeTimer = setTimeout(function () { Mic.hideOverlay(); Mic.armSoon(500); }, 1300);
  },
  onError(code) {
    Mic.on = false;
    clearTimeout(Mic.maxTimer);
    if (code === 6) {                    // مفيش كلام خالص: نسكت ونرجع نستنى
      Mic.hideOverlay();
      Mic.armSoon(300);
      return;
    }
    if (code === 7) {                    // سمع حاجة ومفهمهاش
      Mic.reply(null);
      clearTimeout(Mic.closeTimer);
      Mic.closeTimer = setTimeout(function () { Mic.hideOverlay(); Mic.armSoon(400); }, 1200);
      return;
    }
    if (code === 8 || code === 9) {      // إذن مرفوض أو مفيش خدمة تحويل
      Mic.giveUp();
      return;
    }
    Mic.tries++;                         // الشبكة/المهلة: نحاول بهدوء وبعدين نبطل
    if (Mic.tries > 6) { Mic.giveUp(); return; }
    Mic.hideOverlay();
    Mic.armSoon(Math.min(8000, 600 * Mic.tries));
  },
};

function say(who, text, seconds) {
  el.subWho.textContent = who;
  el.subText.textContent = text;
  el.sub.classList.remove('hide');
  const voiced = Voice.play(text);           // صوت لو السطر له تسجيل
  game.subTimer = Math.max(seconds || 4.2, voiced);
}

function setAct(n) {
  game.act = n;
  if (n === 1) el.actPill.textContent = 'العبد';
  if (n === 2) el.actPill.textContent = 'المأمورية';
  if (n === 3) el.actPill.textContent = 'الملك';
  if (n === 4) el.actPill.textContent = 'اللي فوقك';
  updateHud();
}

function updateHud() {
  el.bricks.textContent = game.act === 1
    ? game.bricks + '/' + SETTINGS.bricksNeeded
    : (game.act === 2 || game.act === 4)
      ? Math.max(0, Math.round(game.enemyHp)) + ' حياة العدو'
      : game.shoutCount + '/3 كلام';
  el.hpbar.style.width = Math.max(0, (game.hp / SETTINGS.playerHp) * 100) + '%';
}

function resetGame() {
  game.state = 'play';
  game.hp = SETTINGS.playerHp;
  game.bricks = 0;
  game.kills = 0;
  game.carrying = false;
  game.shoutCount = 0;
  game.guardTimer = 3;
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
  el.menu.classList.add('hide');
  el.end.classList.add('hide');
  el.hud.classList.remove('hide');
  el.actionBtn.classList.add('hide');
  setAct(1);
  say('الحارس', 'افتح عينك. الطوب هناك، والحيطة هناك. مش محتاج تفكر كتير.', 5);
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

function doAction() {
  if (game.state !== 'play' || game.busy) return;

  if (game.act === 1 && game.hasKnife) stabGuard();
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
  guard.rotation.x = -1.45;
  guard.position.y = 0.28;
  el.actionBtn.classList.add('hide');
  say('', 'الحارس وقع. ومحدش سأل عنه.', 4);
  // الزحمة بتتكلم في اللي حصل
  setTimeout(function () {
    say('واحد من الناس', pickLine(LINES.crowdShock), 3.4);
  }, 4200);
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
  camera.fov = w > h ? 50 : 62;      // في العرض الأفقي نوسّع الرؤية
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));

const clock = new THREE.Clock();
let wallHeight = 0;

function update(dt) {
  // الوقت
  game.strikeTimer = Math.max(0, game.strikeTimer - dt);

  // الكلام بيقفل لوحده
  if (game.subTimer > 0) {
    game.subTimer -= dt;
    if (game.subTimer <= 0) el.sub.classList.add('hide');
  }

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
  }

  /* ---- الزحمة: ناس بتمشي في دواير ---- */
  for (let i = 0; i < crowd.length; i++) {
    const c = crowd[i];
    c.t += dt * c.speed;
    c.mesh.position.set(c.cx + Math.cos(c.t) * c.r, 0, c.cz + Math.sin(c.t) * c.r);
    c.mesh.rotation.y = Math.atan2(-Math.sin(c.t), Math.cos(c.t));
    animateWalk(c.mesh, true, c.t * 5);
  }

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
      // الحيطة بتعلى
      wallHeight += 0.34;
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.3, 0.42),
        new THREE.MeshStandardMaterial({ color: C.brick, roughness: .95 })
      );
      const row = Math.floor((game.bricks - 1) / 5);
      const col = (game.bricks - 1) % 5;
      b.position.set(-1.3 + col * 0.66, 0.16 + row * 0.31, 0);
      b.castShadow = true;
      b.receiveShadow = true;
      wallGroup.add(b);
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
    game.enemyHitTimer -= dt;
    if (dist < 2.4 && game.enemyHitTimer <= 0) {
      game.enemyHitTimer = SETTINGS.enemyHitEvery;
      game.hp -= 12 * SETTINGS.difficulty;
      Sound.hurt();
      updateHud();
      if (game.hp <= 0) {
        game.hp = 0;
        game.state = 'end';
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
  // على العرش الكاميرا تبعد شوية عشان تشوف الملك والعبيد اللي قدامه
  const onThrone = game.act === 3;
  const wide = window.innerWidth > window.innerHeight;   // شاشة أفقية
  const camTargetY = onThrone ? 8.2 : (wide ? 7.4 : SETTINGS.cameraHeight);
  const camBack = onThrone ? 11.8 : (wide ? 10.6 : SETTINGS.cameraBack);
  camera.position.x += (player.position.x - camera.position.x) * Math.min(1, dt * 4);
  camera.position.z += (player.position.z + camBack - camera.position.z) * Math.min(1, dt * 4);
  camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 4);
  camera.lookAt(player.position.x, player.position.y + 1.0, player.position.z - (onThrone ? 6 : 3));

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
  if (game.state !== 'play' && (Mic.on || Mic.auto)) Mic.disarm();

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
   تشغيل
   ============================================================ */

function begin() {
  Sound.init();
  Voice.init();
  Mic.auto = true;
  Mic.tries = 0;
  Mic.armSoon(500);
  if (Sound.ac && Sound.ac.state === 'suspended') Sound.ac.resume();
  resize();
  resetGame();
}

el.playBtn.addEventListener('click', begin);
el.againBtn.addEventListener('click', begin);
window.addEventListener('pointerdown', () => { Voice.init(); Sound.init(); if (Sound.ac && Sound.ac.state === 'suspended') Sound.ac.resume(); }, { once: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) endStick(); });

resize();
camera.position.set(0, SETTINGS.cameraHeight, 5 + SETTINGS.cameraBack);
camera.lookAt(0, 1, 0);
requestAnimationFrame(loop);

// أدوات للتجربة من الكونسول
window.game = game;
window.DBG = {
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
  mic: (text) => Mic.reply(text),                 // نجرب الرد من غير مايك
  match: (text) => matchTalk(text),
  micUI: (on) => (on ? Mic.open() : Mic.close()),
  micLevel: (v) => Mic.setLevel(v),
  micListening: () => Mic.on,
  micArm: () => Mic.armSoon(0),
  guard: () => ({ mode: game.guardMode, idle: +game.idleT.toFixed(1), pos: guard.position.toArray().map(v => +v.toFixed(2)), hp: game.hp }),
  micOverlay: () => !el.micWrap.classList.contains('hide'),
};
