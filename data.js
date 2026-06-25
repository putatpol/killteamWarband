/* Warband datasheet — team & unit data */

// รูป placeholder — เปลี่ยนเป็น URL จริงได้ หรือใส่ imageUrl ในแต่ละตัวละคร
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <rect width="240" height="160" fill="#0e0c0a"/>
      <rect x="8" y="8" width="224" height="144" fill="none" stroke="#8b6914" stroke-width="1" opacity="0.5"/>
      <path d="M120 38 L145 78 L120 66 L95 78 Z" fill="#c9a227" opacity="0.35"/>
      <circle cx="120" cy="92" r="28" fill="none" stroke="#c9a227" stroke-width="1.5" opacity="0.5"/>
      <path d="M108 88 Q120 72 132 88 Q120 98 108 88" fill="#8b6914" opacity="0.4"/>
      <text x="120" y="138" text-anchor="middle" font-family="serif" font-size="11" letter-spacing="3" fill="#6a5a40">PORTRAIT</text>
    </svg>`,
  );

const teams = [
  {
    id: "chaos",
    name: "Chaos: Blood and Steel",
    color: "coral",
    teamTrait: {
      name: "Bloodlust Charge",
      points: [
        'Charge → เดินเพิ่ม +1" ฟรี',
        "Melee ครั้งแรกของ Charge: ทอย 6 = เจาะ Armor Save",
      ],
    },
    units: [
      {
        name: "Menothon",
        role: "Leader",
        move: 4,
        hp: 5,
        save: "3+",
        weapons: [
          {
            type: "Ranged",
            name: "Chaos Bolt",
            range: 12,
            hit: "3+",
            dmg: 1,
          },
          {
            type: "Melee",
            name: "ดาบเพลิงเปลวสุริยะ",
            bonus: "+2",
            dmg: 2,
          },
        ],
        skill: "Blood Offering",
        skillDesc: "จ่าย 1 HP ของตัวเอง → เพิ่ม +1 AP ให้ลูกทีมคนใดก็ได้",
        imageUrl: "img/chaos/menothon.PNG",
      },
      {
        name: "Sangathi",
        role: "Specialist",
        move: 5,
        hp: 4,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "Seductive Glance",
            range: 8,
            hit: "4+",
            dmg: 'ดึงศัตรู 2 ไม่ทำดาเมจ"',
          },
          {
            type: "Melee",
            name: "ดาบหยักกระหายเลือด",
            bonus: "+2",
            dmg: 1,
          },
        ],
        skill: "Mesmerize",
        skillDesc:
          'เมื่อดึงโดนเป้าหมาย ดึงศัตรูเดินเข้ามาหาตรงๆ 2" ทันที',
        imageUrl: "img/chaos/sangathi.PNG",
      },
      {
        name: "Laheenix",
        role: "Main Squad",
        move: 4,
        hp: 4,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "Flail Toss",
            range: 6,
            hit: "4+",
            dmg: 1,
          },
          { type: "Melee", name: "ดาบยักษ์แบกบ่า", bonus: "+2", dmg: 2 },
        ],
        skill: null,
        skillDesc: "แนวกระแทกรับ HP 4 ประชิดหนัก",
        imageUrl: "img/chaos/Laheenix.PNG",
      },
      {
        name: "Phalikxis",
        role: "Main Squad",
        move: 5,
        hp: 4,
        save: "5+",
        weapons: [
          { type: "Melee", name: "ดาบฟันปลาคู่ใจ", bonus: "+2", dmg: 1 },
        ],
        skill: "Blood Frenzy",
        skillDesc: 'HP ≤ 2 → Melee +3, Move 6" ทันที',
        imageUrl: "img/chaos/phalikxis.PNG",
      },
    ],
  },
  {
    id: "bridge",
    name: "The Bridgeburners",
    color: "green",
    teamTrait: {
      name: "Scorched Earth",
      points: [
        "เทิร์นละ 1 ครั้ง · จ่าย 1 AP",
        'วางระเบิดควัน/Molotov ระยะ 6" · พื้นที่ 2×2"',
        "ศัตรูในพื้นที่จบเทิร์น → 1 dmg (เมิน Save)",
      ],
    },
    units: [
      {
        name: "Boss",
        role: "Leader",
        move: 4,
        hp: 4,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลมือ",
            range: 8,
            hit: "4+",
            dmg: 1,
          },
          { type: "Melee", name: "มีดสปาร์ตา", bonus: "+2", dmg: 2 },
        ],
        skill: "Command",
        skillDesc: 'จ่าย 1 AP → ลูกน้องในระยะ 6" เดินฟรี 3"',
        imageUrl: "img/bridge/boss.PNG",
      },
      {
        name: "Gunner",
        role: "Specialist",
        move: 4,
        hp: 3,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลหนัก",
            range: 12,
            hit: "5+",
            dmg: 2,
          },
          { type: "Melee", name: "พานท้ายปืน", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: 'ยิงไกล 12" ดาเมจ 2 หนักมาก',
        imageUrl: "img/bridge/gunner.PNG",
      },
      {
        name: "Sniper Cloak",
        role: "Specialist",
        move: 4,
        hp: 3,
        save: "6+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนยิงซุ่มยิง",
            range: 18,
            hit: "3+",
            dmg: 1,
          },
        ],
        skill: "Camouflage",
        skillDesc: "อยู่หลัง Cover → ศัตรูทอยยิงยากขึ้น 1 ระดับ",
        imageUrl: "img/bridge/snipercloak.PNG",
      },
      {
        name: "Breaker",
        role: "Main Squad",
        move: 5,
        hp: 3,
        save: "5+",
        weapons: [
          { type: "Melee", name: "ค้อนยักษ์", bonus: "+3", dmg: 2 },
        ],
        skill: "Demolition",
        skillDesc: "โจมตีเมินโบนัส Cover ของศัตรู",
        imageUrl: "img/bridge/breaker.PNG",
      },
      {
        name: "Grenadier",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ระเบิดมือ",
            range: 6,
            hit: "4+",
            dmg: "1+Splash",
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: 'ระเบิดทำ Splash ศัตรูรอบ 1" ต้องทอย Save',
        imageUrl: "img/bridge/grenadier.PNG",
      },
    ],
  },
  {
    id: "trench",
    name: "Trench Crusaders",
    color: "gray",
    teamTrait: {
      name: "Zealot Discipline",
      points: [
        'ยืนใกล้กัน ≥2 ตัว ภายใน 3" → สู้ไม่ถอย',
        "HP ลดถึง 0 → ทอย D6, 5+ = เหลือ 1 HP",
      ],
    },
    units: [
      {
        name: "Knight Captain",
        role: "Leader",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนไรเฟิลมาตรฐาน",
            range: 12,
            hit: "3+",
            dmg: 1,
          },
          { type: "Melee", name: "กระบี่ทหาร", bonus: "+2", dmg: 1 },
        ],
        skill: "Iron Discipline",
        skillDesc: 'ทหารในระยะ 6" ได้บวก Save +1 ระดับ',
      },
      {
        name: "Greatsword Knight",
        role: "Specialist",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Melee",
            name: "ดาบยักษ์ศักดิ์สิทธิ์",
            bonus: "+2",
            dmg: 2,
          },
        ],
        skill: "Cleave",
        skillDesc: "ชนะประชิด → ดาเมจ 1 ใส่ศัตรูข้างๆ ฟรี",
      },
      {
        name: "Shield Sniper",
        role: "Specialist",
        move: 3,
        hp: 3,
        save: "3+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนสไนเปอร์ต่อต้านรถถัง",
            range: 18,
            hit: "3+",
            dmg: 2,
          },
          {
            type: "Melee",
            name: "พานท้าย/กระแทกโล่",
            bonus: "+1",
            dmg: 1,
          },
        ],
        skill: "Heavy Weapon & Pavise",
        skillDesc:
          "ไม่ Move → ยิงสไนเปอร์ได้ | ประกาศปักโล่ → รับ Heavy Cover กลางสนาม",
      },
      {
        name: "Trench Gunner",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลรัว",
            range: 8,
            hit: "4+",
            dmg: "1×2dice",
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: "ยิง 2 ลูกพร้อมกัน โอกาสโดนเบิ้ล",
      },
      {
        name: "Shield Trooper",
        role: "Main Squad",
        move: 3,
        hp: 3,
        save: "3+",
        weapons: [
          { type: "Ranged", name: "ปืนพก", range: 8, hit: "4+", dmg: 1 },
          { type: "Melee", name: "กระแทกโล่", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: 'ชนะดวลประชิด → ผลักศัตรูถอย 2"',
      },
    ],
  },
  {
    id: "strigois",
    name: "Strigois",
    color: "purple",
    teamTrait: {
      name: "Shadow Dash",
      points: [
        "Move ผ่าน Terrain → เมิน Overwatch 1 ครั้ง",
        "Retreat Test → +1 แต้มเสมอ",
      ],
    },
    units: [
      {
        name: "Whip Matriarch",
        role: "Leader",
        move: 5,
        hp: 4,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ตวัดแส้",
            range: 6,
            hit: "3+",
            dmg: 1,
          },
          { type: "Melee", name: "มีดสั้นคู่", bonus: "+2", dmg: 1 },
        ],
        skill: "Agile Commander & Whip Snare",
        skillDesc:
          'Move → ลูกน้องในระยะ 6" ขยับตาม 1" | ยิงโดน → ศัตรู Move -2" เทิร์นถัดไป',
        imageUrl: "img/strigois/whipMatriarch.PNG",
      },
      {
        name: "Glaive Sentinel",
        role: "Specialist",
        move: 5,
        hp: 3,
        save: "5+",
        weapons: [
          { type: "Melee", name: "ง้าวยาวโบราณ", bonus: "+3", dmg: 2 },
        ],
        skill: "Lengthened Reach",
        skillDesc: 'โจมตีประชิดถึงระยะ 1.5" (ฐานไม่ต้องชน)',
        imageUrl: "img/strigois/glaiveSentinel.PNG",
      },
      {
        name: "Acrobat Assassin",
        role: "Specialist",
        move: 6,
        hp: 3,
        save: "6+",
        weapons: [
          {
            type: "Melee",
            name: "มีดโค้งคู่สังหาร",
            bonus: "+2",
            dmg: 2,
          },
        ],
        skill: "Leap & Bound",
        skillDesc:
          "ข้ามสิ่งกีดขวางเตี้ยฟรี | Charge จากที่สูง → +3 ประชิดในเทิร์นนั้น",
        imageUrl: "img/strigois/acrobatAssassin.PNG",
      },
      {
        name: "Dual Blade Stalker",
        role: "Main Squad",
        move: 5,
        hp: 3,
        save: "5+",
        weapons: [
          { type: "Melee", name: "มีดสั้นคู่", bonus: "+2", dmg: 1 },
        ],
        skill: null,
        skillDesc: 'ยูนิตสายเร็ว Move 5" ดวลชนะง่าย',
        imageUrl: "img/strigois/dualBladeStalker.PNG",
      },
      {
        name: "Shadow Skirmisher",
        role: "Main Squad",
        move: 5,
        hp: 3,
        save: "5+",
        weapons: [
          { type: "Melee", name: "มีดโค้ง", bonus: "+2", dmg: 1 },
        ],
        skill: null,
        skillDesc: "เดินหน้าพัวพัน ยึด Objectives หรือรุมเสริมดาเมจ",
        imageUrl: "img/strigois/shadowSkirmisher.PNG",
      },
    ],
  },
  {
    id: "space",
    name: "Ultra Marines",
    color: "teal",
    teamTrait: {
      name: "Immovable Fortress",
      points: [
        "ไม่โดน Push/Knockback",
        "Retreat → เมิน dmg ฟรี + ไม่ต้องทอยเช็ค",
      ],
    },
    units: [
      {
        name: "Aegis Captain",
        role: "Leader",
        move: 3,
        hp: 4,
        save: "3+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลพกพา",
            range: 8,
            hit: "3+",
            dmg: 1,
          },
          {
            type: "Melee",
            name: "ดาบพลังงานอัศวิน",
            bonus: "+2",
            dmg: 2,
          },
        ],
        skill: "Hold the Line",
        skillDesc:
          'อยู่ในระยะ 3" จาก Objective → ทอย Save ใหม่ได้ 1 ครั้งเมื่อได้ 1',
        imageUrl: "img/space/aegisCaptain.PNG",
      },
      {
        name: "Missile Juggernaut",
        role: "Specialist",
        move: 3,
        hp: 3,
        save: "3+",
        weapons: [
          {
            type: "Ranged",
            name: "แผงยิงมิสไซล์",
            range: 18,
            hit: "4+",
            dmg: 2,
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: "Cyclone Barrage",
        skillDesc: "ยิงวิถีโค้ง เมิน Cover | ต้องไม่ Move ในเทิร์นนั้น",
        imageUrl: "img/space/missileJuggernaut.PNG",
      },
      {
        name: "Heavy Bolter Vanguard",
        role: "Specialist",
        move: 3,
        hp: 3,
        save: "3+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลหนักทำลายล้าง",
            range: 12,
            hit: "3+",
            dmg: "1×3dice",
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: "Overwhelming Firepower",
        skillDesc: "3 ลูกโดนเป้าเดียว → ศัตรู Shock, เสีย 1 AP",
        imageUrl: "img/space/heavyBolterVanguard.PNG",
      },
      {
        name: "Halberd Knight",
        role: "Main Squad",
        move: 3,
        hp: 3,
        save: "3+",
        weapons: [
          { type: "Melee", name: "ง้าวพลังงานยาว", bonus: "+3", dmg: 2 },
        ],
        skill: null,
        skillDesc: "ประชิดทรงพลังที่สุดในทีม ดวลชนะง่ายจาก +3",
        imageUrl: "img/space/halberdKnight.PNG",
      },
      {
        name: "Iron Punched Bastion",
        role: "Main Squad",
        move: 3,
        hp: 3,
        save: "2+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลสั้น",
            range: 8,
            hit: "4+",
            dmg: 1,
          },
          { type: "Melee", name: "กระแทกหมัดเหล็ก", bonus: "+1", dmg: 2 },
        ],
        skill: null,
        skillDesc: 'Melee พลักศัตรูถอย 1"',
        imageUrl: "img/space/ironPunchedBastion.PNG",
      },
    ],
  },
  {
    id: "lawmen",
    name: "Lawmen",
    color: "navy",
    teamTrait: {
      name: "Tactical Lockdown",
      points: ["In Cover → Save +1"],
    },
    units: [
      {
        name: "Judge Jaeger",
        role: "Leader",
        move: 4,
        hp: 5,
        save: "3+",
        weapons: [
          { type: "Melee", name: "กระบองเหล็กหนาม", bonus: "+2", dmg: 2 },
        ],
        skill: "Riot Shield Wall",
        skillDesc: "เพื่อนหลังฐาน Captain → Save +1 · Reroll 1 ครั้ง",
        imageUrl: "img/lawmen/judgeJaeger.PNG",
      },
      {
        name: "Megaphone Recon",
        role: "Specialist",
        move: 5,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนพกยาวเลเซอร์",
            range: 8,
            hit: "4+",
            dmg: 1,
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: "Let's Move!",
        skillDesc:
          'ใช้ 1 AP → เพื่อนในระยะ 6" Move +2" เข้าหา cover ทันที',
        imageUrl: "img/lawmen/megaphoneRecon.PNG",
      },
      {
        name: "Enforcer Comms",
        role: "Specialist",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนไรเฟิลจู่โจม",
            range: 12,
            hit: "3+",
            dmg: 1,
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: "Tactical Radio",
        skillDesc: "ยังมีชีวิต → Initiative +1",
        imageUrl: "img/lawmen/enforcerComms.PNG",
      },
      {
        name: "Suppressor",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ลูกซองปราบจลาจลหนัก",
            range: 12,
            hit: "4+",
            dmg: 2,
          },
          { type: "Melee", name: "พานท้ายปืน", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: 'หน่วยยิงไกล 12" ดาเมจ 2 หนักมาก',
        imageUrl: "img/lawmen/suppressor.PNG",
      },
      {
        name: "Arbiter",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนพกหลวง",
            range: 8,
            hit: "3+",
            dmg: 1,
          },
          { type: "Melee", name: "กระบองเหล็กหนาม", bonus: "+2", dmg: 1 },
        ],
        skill: "I am the Law!",
        skillDesc: "ศัตรูที่เข้าระชิด ลดค่า melee -1",
        imageUrl: "img/lawmen/arbiter.PNG",
      },
      {
        name: "Patrolman",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลราบจลาจล",
            range: 8,
            hit: "3+",
            dmg: '1 (2 ถ้า <4")',
          },
          { type: "Melee", name: "ประชิด", bonus: "+1", dmg: 1 },
        ],
        skill: null,
        skillDesc: "ยิงระยะใกล้-กลางแม่นยำ Save 4+ พึ่งพาได้",
        imageUrl: "img/lawmen/patrolman.PNG",
      },
    ],
  },
  {
    id: "scum",
    name: "Trench Scum",
    color: "pink",
    teamTrait: {
      name: "Desperate Frenzy",
      points: [
        'เสีย HP → Move +1" ทันที',
        "Melee: ทอย 5–6 = Critical Hit",
      ],
    },
    units: [
      {
        name: "Zealot Preacher",
        role: "Leader",
        move: 4,
        hp: 4,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนกลมือดัดแปลง",
            range: 8,
            hit: "4+",
            dmg: 1,
          },
          { type: "Melee", name: "ไม้กางเขนเหล็ก", bonus: "+2", dmg: 1 },
        ],
        skill: "Fanatical Fervor",
        skillDesc: 'จ่าย 1 AP → ทีม 6" Reroll ลูก 1 ในดวลประชิด',
        imageUrl: "img/scum/zealotPreacher.PNG",
      },
      {
        name: "Executioner",
        role: "Specialist",
        move: 4,
        hp: 4,
        save: "5+",
        weapons: [
          { type: "Melee", name: "ง้าวประหารยักษ์", bonus: "+2", dmg: 3 },
        ],
        skill: "Unstoppable Swing",
        skillDesc: "ดมจ 3 สูงสุด · โจมตีใช้ 2 AP",
        imageUrl: "img/scum/executioner.PNG",
      },
      {
        name: "Gasmask Grenadier",
        role: "Specialist",
        move: 4,
        hp: 3,
        save: "5+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนยิงระเบิดแก๊สพิษ",
            range: 12,
            hit: "4+",
            dmg: 1,
          },
        ],
        skill: "Mustard Gas",
        skillDesc: 'ยิงโดน → แก๊ส 1" · ปลายเทิร์น D6 1–2 = -1 HP',
        imageUrl: "img/scum/gasmaskGrenadier.PNG",
      },
      {
        name: "Bearded Scraprocker",
        role: "Main Squad",
        move: 4,
        hp: 3,
        save: "5+",
        weapons: [
          { type: "Melee", name: "ค้อนทุบหิน", bonus: "+2", dmg: 2 },
        ],
        skill: null,
        skillDesc:
          "ทหารราบสายทุบ ช่วยหัวหน้าดวลประชิด ดาเมจพื้นฐานพึ่งพาได้",
        imageUrl: "img/scum/beardedScraprocker.PNG",
      },
      {
        name: "Dagger Zealot",
        role: "Main Squad",
        move: 5,
        hp: 3,
        save: "4+",
        weapons: [
          {
            type: "Ranged",
            name: "ปืนสั้น",
            range: 6,
            hit: "5+",
            dmg: 1,
          },
          {
            type: "Melee",
            name: "มีดสลักดาบปลายปืน",
            bonus: "+1",
            dmg: 1,
          },
        ],
        skill: null,
        skillDesc:
          'Move 5" วิ่งไวที่สุดในทีม Save 4+ ยึด Objectives ได้ดี',
        imageUrl: "img/scum/daggerZealot.PNG",
      },
    ],
  },
];

const badgeColors = {
  coral: { bg: "#2a1010", fg: "#e85555", border: "#8b1a1a" },
  green: { bg: "#0e1a0c", fg: "#8fd46a", border: "#2a6020" },
  blue: { bg: "#0a1525", fg: "#7eb0e0", border: "#2a5070" },
  gray: { bg: "#1a1a1a", fg: "#c0c0b8", border: "#606060" },
  purple: { bg: "#1a0a25", fg: "#c090e0", border: "#5a3080" },
  teal: { bg: "#0a1a2a", fg: "#4488dd", border: "#1a4060" },
  amber: { bg: "#1a1508", fg: "#e8c84a", border: "#8b6914" },
  navy: { bg: "#060e1a", fg: "#5a8fd4", border: "#1a3058" },
  pink: { bg: "#1a0a10", fg: "#d08090", border: "#804050" },
};
