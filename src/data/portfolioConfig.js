/**
 * Single Source of Truth for "The Dry Texter & The Rude Girl"
 * -----------------------------------------------------------
 * Change CHARACTER_NAMES below to rename both characters everywhere on the site.
 * All section copy, stats, skills, achievements, Chat Lab dialogues, timeline milestones,
 * and contact modal messages live right here—zero hardcoded text in components.
 */

export const CHARACTER_NAMES = {
  him: {
    name: 'Mr. K',
    shortName: 'K',
    handle: '@mr.k.ok',
    archetype: 'The Dry Texter',
    signatureWord: 'k',
  },
  her: {
    name: 'Ms. Attitude',
    shortName: 'Ms. A',
    handle: '@ms.attitude.irl',
    archetype: 'The Rude Girl',
    signatureWord: 'EXCUSE ME?!',
  },
};

const HIM = CHARACTER_NAMES.him.name;
const HER = CHARACTER_NAMES.her.name;

export const portfolioConfig = {
  siteMeta: {
    title: 'The Dry Texter & The Rude Girl — Dual Portfolio',
    brandTop: `${HIM} × ${HER}`,
    brandSub: 'Opposite Texts. Unlikely Truce.',
    footerTagline: `Built with minimal syllables by ${HIM} and maximum volume by ${HER}. No feelings were harmed (mostly).`,
    footerCopyright: `© ${new Date().getFullYear()} ${HIM} & ${HER} Studio. Zero backend, 100% personality.`,
  },

  nav: {
    links: [
      { id: 'hero', label: 'Intro' },
      { id: 'about', label: 'Profiles' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Achievements' },
      { id: 'chat-lab', label: 'Chat Lab' },
      { id: 'timeline', label: 'Timeline' },
      { id: 'contact', label: 'Contact' },
    ],
    themeToggle: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      lightLabel: 'Light',
      darkLabel: 'Dark',
    },
    chatCta: 'Try Chat Lab',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
  },

  hero: {
    bridgeBadge: 'VS',
    scrollCta: 'Meet the duo',
    incomingPrompt: 'Made it home. Thanks for today 💛',
    revealLabel: 'What they meant',
    hideLabel: 'Hide translation',
    him: {
      name: HIM,
      archetype: CHARACTER_NAMES.him.archetype,
      handle: CHARACTER_NAMES.him.handle,
      quip: 'k',
      statusChip: 'Online',
      tagline: 'Reads every word. Remembers every detail. Replies with one letter.',
      typingSequence: [
        `${HIM} is typing…`,
        'Writing three sentences…',
        'Deleting two sentences…',
        'Deleting the last one…',
      ],
      replies: [CHARACTER_NAMES.him.signatureWord],
      secretCaption: '“I took the long way home so we could talk for five more minutes.”',
      replayLabel: 'Replay',
      skipLabel: 'Skip typing',
    },
    her: {
      name: HER,
      archetype: CHARACTER_NAMES.her.archetype,
      handle: CHARACTER_NAMES.her.handle,
      quip: '?!',
      statusChip: 'Online',
      tagline: 'Roasts your outfit. Steals your fries. Shows up the second you need her.',
      replies: ['Ew, don’t get sentimental.', 'Same time tomorrow?'],
      replyBadge: 'Sent in 0.4s',
      secretCaption: '“I’ve already picked out tomorrow’s outfit.”',
    },
  },

  about: {
    eyebrow: '01 / Character Profiles',
    title: 'Two Opposite Worlds',
    subtitle:
      'One communicates in atmospheric silence and single syllables. The other speaks fluent sarcasm at 140 words per minute. Somehow, they balance each other out.',
    decoderHint: 'Tap any signature phrase below to decode what they actually mean.',
    translateLabel: 'Tap to translate',
    meaningPrefix: 'Meaning:',
    him: {
      id: 'him',
      name: HIM,
      handle: CHARACTER_NAMES.him.handle,
      role: CHARACTER_NAMES.him.archetype,
      motto: '"Why use ten words when one letter survives the conversation?"',
      bio: `${HIM} treats exclamation marks like endangered species. While everyone else panics in group chats, he sits calmly with iced coffee, replies "hmm", and quietly fixes the entire problem before anyone notices it broke.`,
      traits: [
        'Lowercase-only purist',
        'Unbothered posture',
        'Secretly remembers birthdays',
        'Thinks "nice" is a standing ovation',
      ],
      decodedReplies: [
        { word: 'k', meaning: 'I read every syllable and fully support you.' },
        { word: 'hmm', meaning: 'Hold on, I’m genuinely analyzing your whole dilemma.' },
        { word: 'ok', meaning: 'Consider it handled. Don’t even worry about it.' },
        { word: 'nice', meaning: 'Honestly? Best news I heard all week.' },
      ],
      stats: [
        { label: 'Reply Speed', value: 14, note: 'Estimated arrival: next Thursday' },
        { label: 'Sass Level', value: 19, note: 'Strictly unintentional deadpan' },
        { label: 'Patience', value: 98, note: 'Survives 8-minute voice notes' },
        { label: 'Hidden Softness', value: 93, note: 'Quietly grabs your favorite snack' },
      ],
    },
    her: {
      id: 'her',
      name: HER,
      handle: CHARACTER_NAMES.her.handle,
      role: CHARACTER_NAMES.her.archetype,
      motto: '"I’m not being rude, I’m just editing your life choices in real time."',
      bio: `${HER} arrives in every chat like a surprise plot twist. She will roast your playlist in four seconds flat, start an unprovoked debate over toast geometry, and insist she "doesn’t care"—while carrying spare Band-Aids, ibuprofen, and a backup plan for you.`,
      traits: [
        'Instant comeback engine',
        'Olympic-grade eye roll',
        'Starts debates for cardio',
        'Fiercely protective softie',
      ],
      decodedReplies: [
        { word: 'Be serious.', meaning: 'You’re ridiculous and it’s slightly endearing.' },
        { word: 'Who asked?', meaning: 'Wait actually keep talking, I’m invested.' },
        { word: 'Don’t annoy me.', meaning: 'Please hang around for twenty more minutes.' },
        { word: 'Text when home.', meaning: 'If you don’t reply safe, I’m calling the coast guard.' },
      ],
      stats: [
        { label: 'Reply Speed', value: 97, note: 'Responds before you hit Send' },
        { label: 'Sass Level', value: 100, note: 'Zero filter, maximum sparkle' },
        { label: 'Patience', value: 15, note: 'Expired four minutes ago' },
        { label: 'Hidden Softness', value: 96, note: 'Secretly saves your goofiest photos' },
      ],
    },
  },

  skills: {
    eyebrow: '02 / Core Specialties',
    title: 'Signature Skills',
    subtitle:
      'Contrasting disciplines honed across thousands of unread notifications and unsolicited debates.',
    synergyLabel: 'Combined Dynamic',
    synergyText: `${HIM} keeps the room at a calm 68°F while ${HER} sets off conversational fireworks. Together, they’re unstoppable.`,
    him: {
      heading: `${HIM}’s Minimalist Arsenal`,
      subheading: 'Maximum emotional stability per syllable.',
      items: [
        {
          title: 'One-Word Replies',
          level: 'Lv. 99',
          percent: 100,
          description:
            'Compresses heartfelt reassurance, scheduling logistics, and moral support into "k", "ok", "hmm", or "nice".',
        },
        {
          title: 'Strategic "Hmm" Deployment',
          level: 'Lv. 95',
          percent: 95,
          description:
            'Neutral enough to commit to nothing, curious enough to make the other person spill three extra plot twists.',
        },
        {
          title: 'Read-Receipt Meditation',
          level: 'Lv. 91',
          percent: 91,
          description:
            'Opens a chaotic 12-message spiral at 1:02 PM, makes tea, contemplates the universe, and responds calmly at 5:40 PM.',
        },
        {
          title: 'Bulletproof Composure',
          level: 'Lv. 98',
          percent: 98,
          description:
            'Absorbs rapid-fire CAPS LOCK messages without blinking, then calmly asks if she ate lunch today.',
        },
        {
          title: 'Silent Care Logistics',
          level: 'Lv. 96',
          percent: 96,
          description:
            'Never delivers dramatic speeches—just fixes your broken charger, shares his umbrella, and says "yeah, no worries."',
        },
      ],
    },
    her: {
      heading: `${HER}’s High-Voltage Toolkit`,
      subheading: 'Surgical wit wrapped in unexpected kindness.',
      items: [
        {
          title: 'Winning Arguments She Started',
          level: 'Lv. 100',
          percent: 100,
          description:
            'Launches an unprovoked debate about the best pasta shape and somehow collects an apology by bubble number twelve.',
        },
        {
          title: '0.3-Second Sarcasm Reflex',
          level: 'Lv. 97',
          percent: 97,
          description:
            'Detects weak excuses across time zones and delivers a three-word reality check before the typing dots fade.',
        },
        {
          title: 'Multi-Bubble Monologues',
          level: 'Lv. 94',
          percent: 94,
          description:
            'Refuses to press Shift+Enter. Prefers turning one single opinion into seven back-to-back notifications.',
        },
        {
          title: 'Weaponized Punctuation',
          level: 'Lv. 92',
          percent: 92,
          description:
            'Can change the entire atmospheric pressure of a room using one period, two question marks, or "lol ok."',
        },
        {
          title: 'Undercover Softie Ops',
          level: 'Lv. 99',
          percent: 99,
          description:
            'Says "you’re on your own" out loud while quietly booking the good table and bringing an extra hoodie for you.',
        },
      ],
    },
  },

  projects: {
    eyebrow: '03 / Hall of Fame',
    title: 'Notable Achievements',
    subtitle:
      'Six documented milestones proving that opposite energy levels can still make legendary memories.',
    filterLabels: [
      { id: 'all', label: 'All (6)' },
      { id: 'him', label: `${HIM} Only` },
      { id: 'her', label: `${HER} Only` },
      { id: 'duo', label: 'Duo Co-Op' },
    ],
    items: [
      {
        id: 'essay-compression',
        owner: 'him',
        ownerLabel: HIM,
        category: 'Compression Record',
        metric: '98% fewer words',
        title: 'The 140-Word Essay → "nice"',
        story: `${HER} typed a cinematic play-by-play of surviving a chaotic Monday, complete with villains and dramatic pauses. ${HIM} read every word, smiled quietly at his screen, and answered "nice". She pretended to be outraged—then pinned the screenshot.`,
      },
      {
        id: 'umbrella-standoff',
        owner: 'her',
        ownerLabel: HER,
        category: 'Tactical Roast',
        metric: '14-min victory',
        title: 'The Forecast Umbrella Standoff',
        story: `${HIM} insisted it wouldn’t rain. ${HER} roasted his weather app, questioned his survival instincts, and packed a spare pink umbrella anyway. When the sky opened up ten minutes later, she shoved it into his hands saying, "Don’t say a single word."`,
      },
      {
        id: 'midnight-pasta',
        owner: 'duo',
        ownerLabel: `${HIM} × ${HER}`,
        category: 'Secret Care',
        metric: '100% fed rate',
        title: 'Operation: "Did You Eat?"',
        story: `Neither will ever admit to worrying. ${HER} threatens, "If you skip dinner again I’m muting you for a week." ${HIM} sends "ok" and texts back a photo of garlic pasta thirty minutes later just so she stops pretending to be furious.`,
      },
      {
        id: 'voice-note-endurance',
        owner: 'him',
        ownerLabel: HIM,
        category: 'Endurance Feat',
        metric: '9m 14s on 1x',
        title: 'Surviving the 9-Minute Voice Note',
        story: `${HER} recorded a nine-minute coffee-walk rant covering three unrelated topics and an ambush by a rude pigeon. ${HIM} listened from start to finish without skipping a second and replied: "hmm. the pigeon had a point." Instant chaos.`,
      },
      {
        id: 'birthday-gift',
        owner: 'her',
        ownerLabel: HER,
        category: 'Plot Twist',
        metric: '3-page card',
        title: 'The Sarcastic Birthday Box',
        story: `She wrapped his birthday gift in a brown paper grocery bag labeled "Congrats on surviving another year, boring." Inside were the exact headphones he mentioned once in February—plus three pages of fiercely affectionate jokes.`,
      },
      {
        id: 'group-chat-ceasefire',
        owner: 'duo',
        ownerLabel: `${HIM} × ${HER}`,
        category: 'Co-Op Legend',
        metric: '2 texts, 0 drama',
        title: 'The Group Chat Ceasefire',
        story: `When weekend dinner plans imploded across forty confused messages, ${HER} dismantled every bad suggestion with pinpoint sarcasm while ${HIM} dropped "7pm. tacos. be there." Silence fell immediately. Best duo in the chat.`,
      },
    ],
  },

  chatLab: {
    eyebrow: '04 / Interactive Simulator',
    title: 'The Chat Lab',
    subtitle:
      'Pick a text or write your own. Replies are scripted, and your messages stay in this browser.',
    modes: [
      { id: 'him', label: `Text ${HIM}`, badge: 'Dry Mode' },
      { id: 'her', label: `Text ${HER}`, badge: 'Sass Mode' },
      { id: 'duo', label: 'Group Chat (Both)', badge: 'Chaos' },
    ],
    decodeLabel: 'Decode hidden softness',
    clearLabel: 'Reset chat',
    chooseCharacterLabel: 'Choose who you’re texting',
    tapPromptLabel: 'Send a quick text',
    emptyStateTitle: 'Phone unlocked and waiting.',
    emptyStateBody: 'Write a message or pick a quick text.',
    phoneInputPlaceholder: 'Type a message…',
    sendLabel: 'Send message',
    threadLabel: 'Conversation',
    // First matching topic wins. Exact quick texts use their full scripts below.
    topics: [
      {
        match: /\b(sad|upset|awful|rough|bad day|miss you|lonely|stressed|crying)\b/i,
        him: { text: 'call?', subtext: 'I have time for the whole story.' },
        her: { text: 'Give me five minutes. I’m bringing snacks.', subtext: 'You don’t have to talk if you don’t want to.' },
      },
      {
        match: /\b(food|hungry|pizza|tacos|dinner|lunch|fries|coffee|eat)\b/i,
        him: { text: 'where', subtext: 'Shoes on. Keys in hand.' },
        her: { text: 'Fine. But I’m stealing a bite.', subtext: 'I was hoping you’d ask.' },
      },
      {
        match: /\b(thanks?|thank you|love|bestie|amazing|proud)\b/i,
        him: { text: '🫶', subtext: 'That took three attempts and a deep breath.' },
        her: { text: 'Gross. Say it again.', subtext: 'I’m saving this one.' },
      },
      {
        match: /\b(bye|night|goodnight|sleep|later)\b/i,
        him: { text: 'gn', subtext: 'I’ll still pick up if you call.' },
        her: { text: 'Go to bed. I better not see you online in ten minutes.', subtext: 'Sleep well. I’ll miss you.' },
      },
      {
        match: /\b(hi+|hey+|hello+|morning|yo+)\b/i,
        him: { text: 'hey', subtext: 'I was just about to text you.' },
        her: { text: 'Oh look who remembered I exist.', subtext: 'Finally! I have news.' },
      },
      {
        match: /\?\s*$/,
        him: { text: 'depends', subtext: 'I need another detail before I commit.' },
        her: { text: 'Is this a trick question or do you want my actual opinion?', subtext: 'You’re getting my actual opinion either way.' },
      },
    ],
    fallback: {
      him: { text: 'hmm', subtext: 'Keep going. I’m listening.' },
      her: { text: 'You can’t just drop that and leave. Details, please.', subtext: 'I’ve cleared my schedule for the full story.' },
    },
    subtextPrefix: 'Actually meant:',
    statusSubtitles: {
      him: 'Replies in 1 word (eventually)',
      her: 'Active • Probably judging your font',
      duo: 'Chaos Group Chat • 2 online',
    },
    typingTextHim: `${HIM} is typing…`,
    typingTextHer: `${HER} is typing furiously…`,
    presets: [
      {
        id: 'morning',
        label: 'Good morning! Have a great day :)',
        him: [
          {
            text: 'morning',
            subtext: 'Look, I used a whole 7-letter word before noon. You’re special.',
          },
        ],
        her: [
          {
            text: 'Why are you smiling through a screen right now, stop it.',
            subtext: 'That actually made my morning better, don’t tell anyone.',
          },
          {
            text: '…also drink water before you start living off espresso.',
            subtext: 'Seriously please take care of yourself today.',
          },
        ],
      },
      {
        id: 'essay',
        label: 'Just sent you a 5-paragraph story, thoughts?',
        him: [
          {
            text: 'nice',
            subtext: 'I read every single paragraph and agreed with your side immediately.',
          },
        ],
        her: [
          {
            text: 'Okay first of all, paragraph three was criminal.',
            subtext: 'I was hooked on every word.',
          },
          {
            text: 'Wait hold on let me read it again, give me 20 seconds to defend you.',
            subtext: 'Nobody messes with you on my watch.',
          },
        ],
      },
      {
        id: 'outfit',
        label: 'Be honest… does this outfit look okay?',
        him: [
          {
            text: 'looks good',
            subtext: 'Two words instead of one. Basically a magazine editorial compliment.',
          },
        ],
        her: [
          {
            text: 'If you keep those socks with those shoes I’m pretending I don’t know you.',
            subtext: 'Swap the socks and you honestly look great.',
          },
          {
            text: 'Wait send a second pic with better lighting, you’re fine.',
            subtext: 'You look awesome, just own it.',
          },
        ],
      },
      {
        id: 'hangout',
        label: 'Want to grab food in 20 minutes?',
        him: [
          {
            text: 'ok',
            subtext: 'Already putting my shoes on right now.',
          },
        ],
        her: [
          {
            text: '20 minutes?? Do I look like a firefighter to you?',
            subtext: 'Yes obviously, I was literally waiting for you to ask.',
          },
          {
            text: 'Fine. Pick somewhere with good fries and don’t rush me.',
            subtext: 'I’ll be ready in 15 minutes.',
          },
        ],
      },
      {
        id: 'clumsy',
        label: 'I just dropped my phone on my face.',
        him: [
          {
            text: 'hmm',
            subtext: 'Genuinely checking if your nose survived, while holding back a laugh.',
          },
          {
            text: 'you good?',
            subtext: 'Two words AND a question mark—I’m officially worried about you.',
          },
        ],
        her: [
          {
            text: 'HAHAHAHAHA deserved honestly.',
            subtext: 'Wait did it actually hurt though??',
          },
          {
            text: 'Are you okay or do I need to bring an ice pack and laugh in person?',
            subtext: 'Asking with genuine concern disguised as teasing.',
          },
        ],
      },
      {
        id: 'care',
        label: 'Wait… do you actually like hanging out with me?',
        him: [
          {
            text: 'yeah',
            subtext: 'You are literally my favorite person to sit in comfortable silence with.',
          },
        ],
        her: [
          {
            text: 'Ew, don’t ask weird emotional questions on a Tuesday.',
            subtext: 'Yes, obviously, you’re stuck with me forever.',
          },
          {
            text: '…obviously, who else would survive my mood swings? Shut up.',
            subtext: 'Thank you for always sticking around.',
          },
        ],
      },
    ],
  },

  timeline: {
    eyebrow: '05 / Origin Story',
    title: 'From First "Hi" to Unlikely Friendship',
    subtitle:
      'Every iconic duo starts with mild confusion, questionable timing, and one shared emergency snack.',
    milestones: [
      {
        date: 'Chapter 01 • Day 1',
        tone: 'her',
        title: 'The Impatient Coffee Line Collision',
        quote: `"Are you going to stare at the espresso machine or press a button?" — ${HER}`,
        reply: `"hi." — ${HIM}`,
        summary:
          'Zero small talk. She delivered a deadpan roast before 9 AM; he blinked once, stepped aside calmly, and handed her the last oat milk carton without a word.',
      },
      {
        date: 'Chapter 02 • Week 3',
        tone: 'him',
        title: 'The First Legendary "ok"',
        quote: `"Wait do you actually have Tuesday’s notes? Don’t judge me." — ${HER}`,
        reply: `"ok" — ${HIM} (followed 11 seconds later by a neatly labeled PDF)`,
        summary:
          'She thought he was brushing her off. Turns out the dry texter had already organized, highlighted, and exported the entire folder before replying with two letters.',
      },
      {
        date: 'Chapter 03 • Month 2',
        tone: 'duo',
        title: 'The Great Fries Debate',
        quote: `"Curly fries are superior and anyone disagreeing lacks whimsy." — ${HER}`,
        reply: `"hmm." — ${HIM}`,
        summary:
          'A forty-message standoff where she brought culinary passion and he deployed strategic neutrality. Ended with both sharing a basket of curly fries at a rainy corner booth.',
      },
      {
        date: 'Chapter 04 • Month 5',
        tone: 'her',
        title: 'Midnight Flat Tire Rescue',
        quote: `"Flat tire on 4th Street. Don’t laugh or I’m blocking you." — ${HER}`,
        reply: `"omw" — ${HIM} (3 letters. Personal panic record.)`,
        summary:
          'He showed up twelve minutes later with a flashlight, hot chocolate in a thermos, and zero jokes until she was safely buckled inside his car.',
      },
      {
        date: 'Chapter 05 • Month 9',
        tone: 'him',
        title: 'The Unspoken Truce',
        quote: `"Nice playlist. Did a sleepy elevator curate it?" — ${HER}`,
        reply: `"thanks" — ${HIM} (quietly adds her favorite song next)`,
        summary:
          'Somewhere between her sharp banter and his quiet steadiness, teasing became their love language. Nobody else gets to roast him—or bore her.',
      },
      {
        date: 'Chapter 06 • Today',
        tone: 'duo',
        title: 'Certified Best Frenemies',
        quote: `"Don’t annoy me today." — ${HER}`,
        reply: `"k" — ${HIM} (already waiting downstairs with two iced coffees)`,
        summary:
          'Two incompatible texting styles operating as one fiercely loyal team. Still waiting on him to use an exclamation point. Still waiting on her to admit she’d miss him in ten minutes.',
      },
    ],
  },

  contact: {
    eyebrow: '06 / Send a Ping',
    title: 'Slide Into Their Inbox',
    subtitle:
      'Pick a recipient carefully. Results are purely fictional, zero backend required, and delivered with 100% personality.',
    himButton: 'Text him (good luck)',
    herButton: 'Text her (at your own risk)',
    himButtonSub: 'Expected wait: 3–5 business days',
    herButtonSub: 'Expected wait: brace for impact',
    modal: {
      demoNotice: 'Demo mode only — messages stay right here in your browser.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex (hopefully brave)',
      topicLabel: 'Vibe / Topic',
      messageLabel: 'Your Message',
      closeLabel: 'Close contact form',
      defaultSenderName: 'Brave Visitor',
      toLabel: 'To:',
      topicPrefix: 'Topic:',
      doneLabel: 'Done',
      him: {
        title: `Message ${HIM}`,
        subtitle: 'Keep it brief. Or write a novel—you’re getting one word either way.',
        placeholder: 'Hey! Just wanted to tell you about my entire week in great detail…',
        topics: ['Casual update', 'Life crisis', 'Sending memes', 'Dinner plan'],
        submitLabel: `Send to ${HIM}`,
        successBadge: 'Read • Typing stopped',
        successReply: 'k',
        successMessage: `Delivered! ${HIM} read every single word, smiled politely at his screen, and already remembers your request. Expect a heartfelt "nice" within 4 to 72 hours.`,
        resetLabel: 'Send another text',
      },
      her: {
        title: `Message ${HER}`,
        subtitle: 'Choose your phrasing wisely. Punctuation will be judged.',
        placeholder: 'Hi! Quick question—please don’t roast me…',
        topics: ['Outfit check', 'Unpopular opinion', 'Need backup', 'Coffee emergency'],
        submitLabel: `Send to ${HER}`,
        successBadge: 'Read 0.1s ago • 3 bubbles incoming',
        successReply: 'Excuse me?!',
        successMessage: `Instant delivery! ${HER} rolled her eyes, muttered "ridiculous," and quietly cleared her afternoon to help you out anyway. Text her when you get home safe.`,
        resetLabel: 'Risk another text',
      },
    },
  },
};
