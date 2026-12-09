/**
 * The order of service at the blessing: what is sung at each moment, from the
 * couple's printed wedding booklet. Only a few copies are printed, so guests
 * follow along here instead.
 *
 * Repeats are data, never written into the text: `times` on a line repeats
 * that line, `times` on a stanza repeats the whole stanza, and `echo` is a
 * phrase closing the line that repeats on its own, set in brackets.
 */
export type Repeat = { text: string; times: number };

export type HymnLine = string | (Repeat & { echo?: Repeat });

export type Stanza = {
  /** e.g. Verse 1, Chorus; in the hymn's own language. */
  label?: string;
  lines: HymnLine[];
  times?: number;
};

export type Hymn = {
  id: string;
  /** The moment in the service it belongs to. */
  moment: string;
  title?: string;
  /** Arabic hymns are set right to left in the Arabic face. */
  lang: 'en' | 'ar';
  stanzas: (Stanza & { lang?: 'en' | 'ar' })[];
};

const BLESSING_VERSE: Stanza = {
  label: 'Verse',
  lines: [
    'The Lord bless you',
    'And keep you',
    'Make His face shine upon you',
    'And be gracious to you',
    'The Lord turn His',
    'Face toward you',
    'And give you peace',
  ],
};

const AMEN: Stanza = { label: 'Chorus', lines: ['Amen, amen, amen', 'Amen, amen, amen'] };

const FAVOR = [
  'May His favor be upon you',
  'And a thousand generations',
  'And your family and your children',
  'And their children, and their children',
];

const PRESENCE: Stanza = {
  label: 'Bridge 2',
  lines: [
    'May His presence go before you',
    'And behind you, and beside you',
    'All around you, and within you',
    'He is with you, He is with you',
    'In the morning, in the evening',
    'In your coming, and your going',
    'In your weeping, and rejoicing',
    'He is for you, He is for you',
  ],
};

const HOW_GREAT: Stanza = {
  label: 'Chorus',
  lines: [
    'How great is our God, sing with me',
    'How great is our God, and all will see',
    'How great, how great is our God',
  ],
};

const CONGRATULATIONS: Stanza = {
  lines: ['بالبهجة و التصفيق', 'مبروك عليك يا عريس'],
  times: 4,
};

export const HYMNS: Hymn[] = [
  {
    id: 'groom',
    moment: "Groom's Entrance",
    title: 'The Handsome Man',
    lang: 'en',
    stanzas: [
      {
        lines: ['The handsome man is coming now', 'Joyful and smiling', 'Everybody feels free', 'The handsome man is coming'],
        times: 4,
      },
      {
        lines: ['The handsome man is in now', 'Joyful and smiling', 'Everybody feels free', 'The handsome man is in now'],
        times: 2,
      },
      {
        lines: ['Jacob is in now', 'Joyful and smiling', 'Everybody feels free', 'Jacob is in now'],
        times: 4,
      },
    ],
  },
  {
    id: 'bride',
    moment: "Bride's Entrance",
    title: 'The Blessing',
    lang: 'en',
    stanzas: [
      BLESSING_VERSE,
      AMEN,
      BLESSING_VERSE,
      AMEN,
      { label: 'Bridge 1', lines: FAVOR, times: 2 },
      PRESENCE,
      { label: 'Refrain', lines: ['He is for you, He is for you'], times: 3 },
      AMEN,
      { label: 'Bridge 1', lines: FAVOR },
      PRESENCE,
      { label: 'Refrain', lines: ['He is for you, He is for you'], times: 2 },
      AMEN,
    ],
  },
  {
    id: 'praises',
    moment: 'Praises',
    title: 'This Is the Day of Joy',
    lang: 'en',
    stanzas: [
      {
        lines: [
          'This is the day of joy, the day of joy, the day of jooooooy',
          'This is the day of joy, the day of joy that the Lord has made',
        ],
        times: 4,
      },
      { lang: 'ar', lines: ['محبة تاي معي يسوع محبة ما بي كلاسو'], times: 4 },
    ],
  },
  {
    id: 'signing',
    moment: 'Signing of the Marriage',
    title: 'Lord Has Done',
    lang: 'en',
    stanzas: [
      {
        label: 'Verse 1',
        lines: [
          'See what the Lord has done',
          'See what the Lord has done',
          'What we waited for has come to pass',
          { text: 'See what the Lord has done', times: 2 },
        ],
      },
      {
        label: 'Verse 2',
        lines: [
          'See what the Lord has done',
          'Can you see what the Lord has done?',
          'What they are waiting for has come to pass',
          { text: 'See what the Lord has done', times: 2 },
        ],
      },
    ],
  },
  {
    id: 'special',
    moment: 'Special Hymn',
    title: 'بعرفك يا حبيب العمر',
    lang: 'ar',
    stanzas: [
      {
        label: '١',
        lines: [
          { text: 'بعرفك يا حبيب العمر لما تقابلت معاك وقلت لي انا معاك كل الزمن حتحميني', times: 2 },
          { text: 'خليتني فيك انسان جديد', echo: { text: 'من البعاد بقيت قريب', times: 3 }, times: 2 },
        ],
      },
      {
        label: '٢',
        lines: [
          { text: 'انت بس يا حبيب العمر بهدي ليك قلبي وباقي عمري كلو ليك اعيشه فيك يا يسوع', times: 2 },
          { text: 'ما اروع الحب فيك', echo: { text: 'ما اجمل الحديث عنك', times: 3 }, times: 2 },
        ],
      },
      {
        label: '٣',
        lines: [
          { text: 'لكن خلاص آن الاوان اكيد حبيبي قريب وقلبي ما بيرضى الصبر مشتاق شديد للحبيب', times: 2 },
          { text: 'ده يسوع حبيب العمر', echo: { text: 'وجدت فيه كل الصفات', times: 3 }, times: 2 },
        ],
      },
    ],
  },
  {
    id: 'offertory',
    moment: 'Offertory',
    title: 'غالية غالية',
    lang: 'ar',
    stanzas: [
      { label: 'القرار', lines: [{ text: 'غالية غالية انت اصلك المسيح', times: 2 }] },
      {
        lines: ['يا غالية كيف طال انتظارك وعريسك أغلى زول', 'وانت راسخة في إيمانك زي حبيبك مافي زول'],
        times: 2,
      },
      {
        label: '١',
        lines: ['غالية أنتِ يا كنيسة والصليب سر لجمالك', { text: 'لا كلمات من معاجم ولا كلام حيكفي وصفك', times: 2 }],
      },
      {
        label: '٢',
        lines: ['ما في زول أدرك جمالك غير يسوع وحده إلهك', { text: 'وعشان اختارك أنتِ السماء حيكون نصيبك', times: 2 }],
      },
      {
        label: '٣',
        lines: ['وهناك حيتم زفافك كرنفال وسط الملاك', { text: 'ما مهم اليوم متين بس كفاية يسوع عريسك', times: 2 }],
      },
    ],
  },
  {
    id: 'communion',
    moment: 'Holy Communion',
    title: 'Great Is Our God',
    lang: 'en',
    stanzas: [
      {
        label: 'Verse 1',
        lines: [
          'The splendor of a King, clothed in majesty',
          'Let all the earth rejoice',
          'All the earth rejoice',
          'He wraps himself in Light, and darkness tries to hide',
          'And trembles at His voice',
          'Trembles at His voice',
        ],
      },
      HOW_GREAT,
      {
        label: 'Verse 2',
        lines: [
          'Age to age He stands',
          'And time is in His hands',
          'Beginning and the end',
          'Beginning and the end',
          'The Godhead Three in One',
          'Father Spirit Son',
          'The Lion and the Lamb',
          'The Lion and the Lamb',
        ],
      },
      HOW_GREAT,
      {
        label: 'Bridge',
        lines: ['Name above all names', 'Worthy of our praise', 'My heart will sing', 'How great is our God'],
      },
      HOW_GREAT,
    ],
  },
  {
    id: 'recessional',
    moment: 'Recessional',
    title: 'بالبهجة و التصفيق',
    lang: 'ar',
    stanzas: [
      {
        lines: ['فكر كيف يكون البيت', 'لو ما يسوع هو البناهُ', 'فكر كيف يكون البيت', 'لو ما يسوع أمله و رجاءه'],
        times: 2,
      },
      CONGRATULATIONS,
      {
        lines: ['حبك و قلبك يصبح ليها', 'زي ما يسوع حب الكنيسة', 'لدنياك هي شريكة', 'معينة نظيرة وافيه عريسها'],
        times: 2,
      },
      CONGRATULATIONS,
      {
        lines: ['وزيها تاني مافي عروسة', 'بفضل يسوعنا هو الفداها', 'فوق الدنيا باقية منارة', 'كل الكون تسمع نداها'],
        times: 2,
      },
      {
        lines: [
          { text: 'مبروك عليك يا عريس', times: 6 },
          { text: 'مبروك عليك يا عروسة', times: 6 },
        ],
      },
    ],
  },
];
