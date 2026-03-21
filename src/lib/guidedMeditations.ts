export interface GuidancePrompt {
  time: number;
  text: string;
}

export const guidedMeditations: Record<string, GuidancePrompt[]> = {
  'Mindful Breathing Meditation': [
    {
      time: 0,
      text: 'Welcome to your mindful breathing practice. Find a comfortable seated position, with your back straight but not rigid.'
    },
    {
      time: 30,
      text: 'Gently close your eyes, or lower your gaze softly to the ground. Allow your body to settle into stillness.'
    },
    {
      time: 60,
      text: 'Begin to notice your breath. Feel the natural rhythm of air flowing in and out of your body.'
    },
    {
      time: 120,
      text: 'Place your attention on your belly. Notice how it rises with each inhale... and falls with each exhale.'
    },
    {
      time: 180,
      text: 'You may notice your mind beginning to wander. This is completely natural. Simply acknowledge the thought...'
    },
    {
      time: 240,
      text: '...and gently guide your attention back to your breath. No judgment, just gentle return.'
    },
    {
      time: 300,
      text: 'Feel the coolness of the air as you breathe in... and the warmth as you breathe out.'
    },
    {
      time: 360,
      text: 'Continue breathing naturally. There is nothing you need to change or fix. Simply observe.'
    },
    {
      time: 420,
      text: 'Each breath is an anchor, bringing you into this present moment. Right here, right now.'
    },
    {
      time: 480,
      text: 'If your mind wanders again, that is okay. Mindfulness is the practice of returning, again and again.'
    },
    {
      time: 540,
      text: 'Notice any sensations in your body. Perhaps tension releasing, or a sense of calm settling in.'
    },
    {
      time: 600,
      text: 'Continue with your breath. In... and out. Simple. Present. Peaceful.'
    },
    {
      time: 660,
      text: 'As we approach the end of this practice, take three deep, intentional breaths.'
    },
    {
      time: 720,
      text: 'Slowly begin to deepen your breath. Wiggle your fingers and toes. Gently open your eyes.'
    },
    {
      time: 780,
      text: 'Carry this sense of calm awareness with you. You can return to your breath at any moment today.'
    }
  ],
  'Body Scan Meditation': [
    {
      time: 0,
      text: 'Welcome to your body scan meditation. Lie down on your back, or sit comfortably with your back supported.'
    },
    {
      time: 30,
      text: 'Allow your eyes to close gently. Take a few deep breaths, letting your body soften and release.'
    },
    {
      time: 60,
      text: 'Begin by bringing your awareness to the top of your head. Notice any sensations here... tension, tingling, or perhaps nothing at all.'
    },
    {
      time: 120,
      text: 'Slowly move your attention to your forehead. Release any tightness. Let your forehead be smooth and soft.'
    },
    {
      time: 180,
      text: 'Bring awareness to your eyes. Notice any tension around your eyes and let it melt away.'
    },
    {
      time: 240,
      text: 'Move to your jaw. Many of us hold tension here. Slightly part your lips and let your jaw relax completely.'
    },
    {
      time: 300,
      text: 'Scan your neck and shoulders. These areas often carry the weight of our worries. Let them drop and soften.'
    },
    {
      time: 360,
      text: 'Move your awareness down your arms, through your elbows, to your wrists and hands. Feel the life energy in your fingertips.'
    },
    {
      time: 420,
      text: 'Bring attention to your chest. Feel your heart beating, your lungs expanding and contracting with each breath.'
    },
    {
      time: 480,
      text: 'Move to your belly. Let it be soft and relaxed. Breathe into this space.'
    },
    {
      time: 540,
      text: 'Scan your lower back and hips. Release any holding or gripping here.'
    },
    {
      time: 600,
      text: 'Move down your legs... your thighs, knees, calves. Feel the support beneath you.'
    },
    {
      time: 660,
      text: 'Bring awareness to your ankles and feet. Wiggle your toes slightly. Feel your connection to the earth.'
    },
    {
      time: 720,
      text: 'Now expand your awareness to your entire body. Feel yourself as a complete whole, relaxed and at peace.'
    },
    {
      time: 780,
      text: 'Take a deep breath in... and out. Begin to wiggle your fingers and toes. Slowly open your eyes when ready.'
    },
    {
      time: 840,
      text: 'Notice how you feel. This relaxed state is always available to you through this practice.'
    }
  ],
  'Loving-Kindness Meditation (Metta)': [
    {
      time: 0,
      text: 'Welcome to loving-kindness meditation. Sit comfortably with your spine upright, your hands resting gently in your lap.'
    },
    {
      time: 30,
      text: 'Close your eyes softly. Take a few deep breaths, allowing your body and mind to settle into this moment.'
    },
    {
      time: 60,
      text: 'Begin by bringing attention to yourself. Place a hand over your heart if that feels comfortable.'
    },
    {
      time: 120,
      text: 'Silently offer yourself these words: "May I be happy. May I be healthy. May I be safe. May I live with ease."'
    },
    {
      time: 180,
      text: 'Repeat gently: "May I be happy. May I be healthy. May I be safe. May I live with ease."'
    },
    {
      time: 240,
      text: 'Feel these wishes settling into your heart. You deserve love and kindness, just as you are.'
    },
    {
      time: 300,
      text: 'Now bring to mind someone you love dearly. Picture their face, feel their presence.'
    },
    {
      time: 360,
      text: 'Offer them these words: "May you be happy. May you be healthy. May you be safe. May you live with ease."'
    },
    {
      time: 420,
      text: 'Continue: "May you be happy. May you be healthy. May you be safe. May you live with ease."'
    },
    {
      time: 480,
      text: 'Now think of a neutral person—someone you see but don\'t know well. Perhaps a neighbor or shopkeeper.'
    },
    {
      time: 540,
      text: 'Extend the same wishes: "May you be happy. May you be healthy. May you be safe. May you live with ease."'
    },
    {
      time: 600,
      text: 'If you feel ready, bring to mind someone you have difficulty with. This can be challenging.'
    },
    {
      time: 660,
      text: 'Gently offer: "May you be happy. May you be healthy. May you be safe. May you live with ease."'
    },
    {
      time: 720,
      text: 'Now expand your awareness to include all beings everywhere. All people, all creatures.'
    },
    {
      time: 780,
      text: 'May all beings be happy. May all beings be healthy. May all beings be safe. May all beings live with ease.'
    },
    {
      time: 840,
      text: 'Rest in this universal loving-kindness. Let it radiate from your heart in all directions.'
    },
    {
      time: 870,
      text: 'Take a deep breath. When you\'re ready, gently open your eyes, carrying this loving energy with you.'
    }
  ]
};

export function getGuidanceForPractice(practiceName: string): GuidancePrompt[] | null {
  return guidedMeditations[practiceName] || null;
}
