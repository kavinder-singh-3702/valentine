export const LAPTOP_LATE_LINE = "I'm late because my laptop gave up, but my feelings didn't."

export const VALENTINE_WEEK_DAYS = [
  {
    monthDay: '02-07',
    name: 'Rose Day',
    title: 'A Rose For My Love',
    teaser: 'A soft surprise is waiting to bloom.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'rose',
    interactionType: 'roseBloom',
    content: {
      intro:
        'Babbu, every rose in the world still loses to your smile. This is day one of a story written only for you.',
      lines: [
        'You make ordinary moments feel like festivals.',
        'Your laugh stays with me long after the call ends.',
        'If I could send one rose per heartbeat, I would still fall short.'
      ],
      buttonLabel: 'Let the rose bloom'
    }
  },
  {
    monthDay: '02-08',
    name: 'Propose Day',
    title: 'A Letter I Wanted To Say In Person',
    teaser: 'A sealed letter is waiting for your touch.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'propose',
    interactionType: 'envelopeReveal',
    content: {
      greeting: 'To: Babbu (my Billauta)',
      body: [
        'You are the calm in my chaos and the color in my routine.',
        'I do not want only memories with you, I want a lifetime of mornings and sunsets with you.',
        'Will you let me love you gently, honestly, and forever?'
      ]
    }
  },
  {
    monthDay: '02-09',
    name: 'Chocolate Day',
    title: 'Sweetness Check',
    teaser: 'A chocolate box is waiting to be opened.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'chocolate',
    interactionType: 'chocoReveal',
    content: {
      intro: 'Pick a chocolate and I will tell you why you are sweeter, Billauta.',
      surprises: [
        'You are my comfort after every hard day.',
        'You make me kinder without ever asking for it.',
        'Your name on my phone still makes me smile.',
        'With you, even silence feels warm and safe.'
      ]
    }
  },
  {
    monthDay: '02-10',
    name: 'Teddy Day',
    title: 'Pocket-Sized Hugs',
    teaser: 'A tiny teddy is waiting for a cuddle meter.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'teddy',
    interactionType: 'teddyHug',
    content: {
      intro: 'Tap to charge this teddy with the hugs I owe you, Babbu.',
      milestones: [
        'Warm hug',
        'Long hug',
        'Can-not-let-go hug',
        'Forever hug'
      ]
    }
  },
  {
    monthDay: '02-11',
    name: 'Promise Day',
    title: 'Promises I Intend To Keep',
    teaser: 'Three promises are waiting to be revealed.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'promise',
    interactionType: 'promiseFlip',
    content: {
      promises: [
        'I will listen first and protect your peace always.',
        'I will celebrate your wins like they are my own.',
        'I will choose us even on ordinary and difficult days.'
      ]
    }
  },
  {
    monthDay: '02-12',
    name: 'Hug Day',
    title: 'Hold For A Hug',
    teaser: 'A warm animation unlocks when you hold the button.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'hug',
    interactionType: 'hugHold',
    content: {
      intro: 'Press and hold for two seconds to unlock my hug note, Babbu.',
      reveal: 'If I could, I would pause the world right now and hold you till every worry melted away.'
    }
  },
  {
    monthDay: '02-13',
    name: 'Kiss Day',
    title: 'A Tiny Love Voucher',
    teaser: 'Scratch the card to reveal your voucher.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'kiss',
    interactionType: 'kissVoucher',
    content: {
      voucher: 'Unlimited forehead kisses plus one surprise date planned only for you.'
    }
  },
  {
    monthDay: '02-14',
    name: "Valentine's Day",
    title: 'The Final Question',
    teaser: 'A special surprise opens today with your secret code.',
    lateLine: LAPTOP_LATE_LINE,
    themeKey: 'valentine',
    interactionType: 'finalProposal',
    content: {
      prompt: 'Babbu, my Billauta, will you be my Valentine and my favorite forever?'
    }
  }
]
