#!/usr/bin/env python3
"""يحوّل ملفات الصوت اللي جاية من tools speak لـ mp3 صغير ويحطها في اللعبة."""
import json, os, re, subprocess, sys

SRC = '/tmp/game2/src'
OUT = os.path.join(SRC, 'voice')
IN_DIRS = (os.environ.get('VOICE_IN') or '/downloads/voice:/downloads').split(':')
lines = json.load(open('/tmp/lines.json', encoding='utf-8'))

ids = []
for key, pre in [('guard','G'), ('commander','C'), ('player','P'), ('vizier','V'), ('slaves','S')]:
    for i, t in enumerate(lines[key], 1):
        ids.append(('%s%02d' % (pre, i), t))

extra = [
 ('N01','افتح عينك. الطوب هناك، والحيطة هناك. مش محتاج تفكر كتير.'),
 ('N02','القائد شتمك قدام الكل. روّح له واقتله. مفيش محكمة، ومفيش سؤال.'),
 ('N03','الملك مات. مفيش ملك. ... إنت أقرب واحد للعرش.'),
 ('N04','أول قرار ليك كملك: محدش يقعد.'),
 ('N05','قوم من العرش. العرش مش بتاعك، العرش بتاعي أنا.'),
 ('N06','قرب شوية. الضرب من بعيد مش بيمسك.'),
 ('N07','... كنت فاكر إنك مش هتقدر.'),
 ('N08','... ده مش عدل.'),
 ('N09','أهو ده اللي أنا بقوله. اشتغلت. يعني ممكن تشتغل. يعني إنت مش غبي، إنت بس كسول.'),
]
ids += extra

talk = [
 ('R01','اسكت، مش عايز أسمع لك صوت.'),
 ('R02','إنت بتهددني؟ إنت؟'),
 ('R03','كلام كتير من عبد مفيهوش طوب.'),
 ('R04','سامعك. وبرضه مش مهتم.'),
 ('R05','قول تاني، بس المرة دي وإنت شايل.'),
 ('R06','إنت فاكر إن الكلام بيعمل حاجة؟'),
 ('R07','أه. حلو. شيل الطوب.'),
 ('R08','ربنا يهديك... ولا لأ، خليك كده.'),
 ('R09','إنت بتكلم مين؟'),
 ('R10','متتكلمش معايا. إنت بتشيل، أنا بقرر.'),
 ('R11','آه، اشتكي. أنا كمان اشتكيت، ومحدش سمعني.'),
 ('R12','خلص كلامك؟ الطوب مستنيك.'),
]
ids += talk

knife = [
 ('K01','واحد. مفيش حد شاف.'),
 ('K02','الحارس وقع. ومحدش سأل عنه.'),
 ('K03','كنت فاكر إنك هتعيش أكتر من كده.'),
 ('K04','شفت السكينة في إيده. خدتها.'),
 ('CR01','شوفوا العبد بيعمل إيه.'),
 ('CR02','سيبه، ده مجنون.'),
 ('CR03','أنا مش شايف حاجة. أنت شوفت حاجة؟'),
 ('G12','إنت واقف ليه؟ إيدك مش بتشتغل، أنا هشغلها.'),
]
ids += knife

# دفعة الشتائم والردود
ids += [
 ('G13','يلا يا ابن الكلب، اتحرك.'),
 ('G14','إنت يا ابن الوسخ، الطوب مش هيشيل نفسه.'),
 ('G15','اسكت يا ولد يا وسخ.'),
 ('G16','إنت أوسخ حاجة في الحوش ده.'),
 ('G17','يا صرصار، يا ابن الصرصار.'),
 ('G18','بقى ده شغل؟ ده شغل كلب.'),
 ('G19','إنت مش عبد، إنت مصيبة.'),
 ('G20','امشي يا حيوان، امشي.'),
 ('G21','ولد زي الزفت.'),
 ('G22','إيدك يا قذارة.'),
 ('G23','مفيش فيك حاجة تنفع، ولا حتى الشكل.'),
 ('G24','شكل منظرك بيوجع قلبي.'),
 ('R13','إنت يا عم بتعمل إيه؟'),
 ('R14','إيه ده؟ إنت بتهزر معايا؟'),
 ('R15','بص على ده، بيتكلم.'),
 ('R16','أقول لك إيه... روح ربّي نفسك.'),
 ('R17','مين سمعك أصلاً؟'),
 ('R18','إيه ده؟! إيه اللي بيحصل ده؟'),
 ('R19','يا نهار اسود، ده عمل إيه؟'),
 ('R20','لا لا لا، ده كلام تاني.'),
]


def find(i):
    for d in IN_DIRS:
        for ext in ('wav','mp3','m4a','ogg','opus','flac'):
            for name in (i + '.' + ext, i.lower() + '.' + ext):
                p = os.path.join(d, name)
                if os.path.exists(p):
                    return p
    return None

os.makedirs(OUT, exist_ok=True)
made, missing = [], []
for i, text in ids:
    src = find(i)
    if not src:
        missing.append(i)
        continue
    dst = os.path.join(OUT, i.lower() + '.mp3')
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-i', src,
           '-ac', '1', '-ar', '22050', '-b:a', '32k',
           '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', dst]
    r = subprocess.run(cmd)
    if r.returncode != 0 or not os.path.exists(dst):
        missing.append(i + '(convert-fail)')
        continue
    made.append((i, text, os.path.getsize(dst)))

# اكتب الخريطة في game.js
entries = ''.join("  %s: 'voice/%s.mp3',\n" % (json.dumps(t, ensure_ascii=False), i.lower())
                  for i, t, _ in made)
block = "const VOICE = {\n" + entries + "};"
p = os.path.join(SRC, 'game.js')
s = open(p, encoding='utf-8').read()
s2 = re.sub(r'// ==== VOICE MAP START.*?// ==== VOICE MAP END ====',
            '// ==== VOICE MAP START (بيتولّد أوتوماتيك من voice.py — متعدلوش بإيدك) ====\n'
            + block + '\n// ==== VOICE MAP END ====', s, flags=re.S)
open(p, 'w', encoding='utf-8').write(s2)

total = sum(z for _, _, z in made)
print('clips: %d  missing: %d  total mp3: %.0f KB' % (len(made), len(missing), total / 1024))
print('missing:', ' '.join(missing) if missing else '-')
