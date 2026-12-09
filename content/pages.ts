/**
 * PAGE CONTENT for every page except the homepage.
 * Each page is a list of sections. Edit the text between the quotation marks.
 */
import type { FaqId } from "./site";
import { nyRegions } from "./regions";

export type PageSection =
  | { kind: "prose"; eyebrow: string; heading: string; paragraphs: string[] }
  | {
      kind: "list";
      eyebrow: string;
      heading: string;
      intro?: string;
      /** Optional short line just above the bullet points, e.g. "It can look like:" */
      listIntro?: string;
      items: string[];
      columns?: 1 | 2;
    }
  | { kind: "pairs"; eyebrow: string; heading: string; intro?: string; items: { title: string; body: string }[] }
  | { kind: "quote"; text: string; followUp: string }
  | { kind: "outOfNetwork" }
  | { kind: "credentials"; eyebrow: string; heading: string }
  | { kind: "video"; eyebrow: string; heading: string }
  | {
      kind: "photos";
      eyebrow: string;
      heading: string;
      caption: string;
      images: { src: string; alt: string; width: number; height: number }[];
    }
  | { kind: "contact"; eyebrow: string; heading: string; intro: string; note: string }
  | { kind: "faq"; eyebrow: string; heading: string; ids: FaqId[] };

export type PageContent = {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  hero: {
    eyebrow: string;
    heading: string;
    lead: string;
    /** Show the small headshot beside the heading. Defaults to yes. */
    portrait?: boolean;
    /** Show the booking button under the heading. Defaults to yes. */
    booking?: boolean;
    /** Use the seated headshot instead of the main one. */
    portraitVariant?: "main" | "seated";
  };
  /** Shown under the heading on policy pages, e.g. "October 20, 2026". */
  lastUpdated?: string;
  sections: PageSection[];
  /** The dark booking band at the bottom. Leave out to hide it. */
  closing?: { heading: string; body: string };
  related?: { label: string; href: string }[];
};

export const adhdPage: PageContent = {
  slug: "/adhd-therapy",
  seoTitle: "ADHD Therapy for Professionals in New York",
  seoDescription:
    "Telehealth therapy across New York State for adults with ADHD in demanding jobs. Executive functioning strategies and psychotherapy with Tanya Fridland, LCSW, JD, a former BigLaw attorney.",
  breadcrumb: "ADHD",
  hero: {
    eyebrow: "Therapy for adults with ADHD",
    heading: "You’re bright and talented, but you can never seem to put in the effort.",
    lead:
      "You know what you need to do, and you very much want to do it, but sometimes it seems like you physically cannot get up from bed, open your computer, or start a task. Even once started, any obstacle you encounter leads you to take a break and not resume. Your brain replays interactions over and over, cringing at what you said or did or how many times you overshared or interrupted. It doesn’t have to be this way. You can improve both your functioning and the way you feel about yourself.",
  },
  sections: [
    {
      kind: "list",
      eyebrow: "ADHD at work",
      heading: "Working twice as hard to produce half as much.",
      intro:
        "It seems like you put in twice as much effort to convince yourself to start or finish a task as your colleagues do. And then you might miss a deadline, pull an overnight, or otherwise finish in a non-planned way.",
      listIntro: "ADHD at work can look like:",
      items: [
        "Working evenings or overnight to make up for not working during the day",
        "Putting off long-term projects until right up to the deadline, and stressing when someone checks in on the status of it halfway through",
        "Playing whack-a-mole with an inbox that never seems to get smaller",
        "Strong performance reviews and a constant fear of being “found out”",
        "Living for weekends and vacations, then feeling guilty while on one and not being able to relax",
        "Feeling irritable, guilty, and frustrated and taking that out on loved ones",
      ],
      columns: 2,
    },
    {
      kind: "prose",
      eyebrow: "More than attention",
      heading: "ADHD is about executive dysfunction and emotional dysregulation.",
      paragraphs: [
        "ADHD affects more than just the practical elements of a day. There are the well-known executive functioning difficulties, including difficulty planning, prioritizing, organizing, starting tasks, managing time, and staying focused. There are also the emotional effects of those: feeling guilty, anxious, irritable, depressed, frustrated, or hopeless. And there is the emotional dysregulation piece, which can lead to social anxiety, rumination, and difficulty with making or keeping friends.",
        "ADHD that isn’t managed can often lead to burnout, shame, and low self-esteem. I believe in a holistic therapy approach that addresses all angles: practical skills to deal with executive functioning issues, emotional regulation skills, distress tolerance skills, and a long-term goal of improving not only functioning but also self-esteem.",
      ],
    },
    {
      kind: "pairs",
      eyebrow: "What we work on",
      heading: "The practical and the emotional.",
      items: [
        {
          title: "Changing the environment",
          body: "We’ll examine what changes we can make that affect the way your brain works.",
        },
        {
          title: "Teaching executive functioning strategies",
          body: "We’ll examine what works best and what strategies we can employ to work with your brain.",
        },
        {
          title: "Perfectionism",
          body: "We’ll chip away at old frameworks and habits that don’t serve you.",
        },
        {
          title: "Relationships and family",
          body: "We’ll understand how ADHD affects your relationships and how you want to show up moving forward.",
        },
        {
          title: "Self-esteem, anxiety, and depression",
          body: "We’ll look at how ADHD symptoms ricochet and affect each area of your life. We’ll do the work to decrease distress and develop peace.",
        },
        {
          title: "The short- and the long-term",
          body: "We’ll build momentum by achieving small objectives that lead to long-term goals.",
        },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Diagnosed as an adult or suspect you might have ADHD",
      heading: "You don’t need a diagnosis to begin.",
      paragraphs: [
        "Together, we can explore if an ADHD diagnosis and formal evaluation would be helpful for you. But, your symptoms do not vanish even if the answer is “no.” We’ll work together to address what brings you to therapy.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "One person for accountability and therapeutic care",
      heading: "The executive functioning skills and the emotional work, intertwined.",
      paragraphs: [
        "Many wonder if they need both an executive functioning coach and a therapist. In my experience, it is hard to separate executive dysfunction from the emotional havoc it can wreak on you. You cannot separate the procrastination over impending tasks from the sense of anxiety, guilt, and hopelessness that can inspire. The work on both fronts is inextricably linked.",
        "That’s why I take the unique approach of teaching practical skills while also addressing the emotional impact of ADHD. Each session might look a bit different depending on your needs at the time. There is no one-size-fits-all. We experiment with strategies and adjust based on what works best for you.",
      ],
    },
    {
      kind: "faq",
      eyebrow: "Questions",
      heading: "Questions about ADHD therapy.",
      ids: ["adhd-diagnosis", "coach-or-therapist", "organization-only", "medication", "employer", "scheduling"],
    },
    { kind: "outOfNetwork" },
  ],
  closing: {
    heading: "Spend less time struggling.",
    body: "The goal isn’t to become perfectly organized. It’s to have more energy for the life you want. A free consultation is a good place to start.",
  },
  related: [{ label: "Therapy for working parents", href: "/working-parents" }],
};

export const parentsPage: PageContent = {
  slug: "/working-parents",
  seoTitle: "Therapy for Working Parents in New York",
  seoDescription:
    "Telehealth therapy across New York State for working parents in demanding careers who feel they’re falling short at work and at home. Tanya Fridland, LCSW, JD, former BigLaw attorney.",
  breadcrumb: "Working Parents",
  hero: {
    eyebrow: "Therapy for working parents",
    heading: "If it’s not one thing, it’s another.",
    lead:
      "You’re answering work emails at a birthday party and ordering goggles between work calls. You cannot be all things for all people at all moments of the day. Together, we can work on strategies to alleviate the irritation, anger, anxiety, and guilt that can accompany being a working parent.",
  },
  sections: [
    {
      kind: "list",
      eyebrow: "Sound familiar?",
      heading: "You always feel like you’re failing at something.",
      intro: "Maybe you’re:",
      items: [
        "Snapping on your kids and partner for any minor thing",
        "Dealing with imposter syndrome at work",
        "Holding the mental load of every admin decision at work and home: When does one kid next go to the dentist? Who needs to be added to this meeting at work?",
        "Parenting a child with ADHD or other needs and neglecting your own needs",
        "Leaving work too early for a kid who has a fever or feeling guilty while someone else attends to your sick child",
        "Never getting a moment to yourself from the moment your alarm rings to when your head hits the pillow",
      ],
      columns: 2,
    },
    {
      kind: "quote",
      text: "“I feel like I’m always letting someone down.”",
      followUp:
        "I’ve heard versions of this from many of my clients. You’re not failing, you’re not a bad parent, and you’re not a bad employee or boss. You are trying to carry several enormous burdens simultaneously, without the emotional regulation or executive functioning tools to do so. Let’s work together to change that.",
    },
    {
      kind: "prose",
      eyebrow: "Why it’s harder now",
      heading: "Parenthood, work, and other expectations demand more than 100% of your time.",
      paragraphs: [
        "You likely didn’t have loads of free time before becoming a parent. And yet, you are now expected to fit a full parenting schedule somewhere into your already demanding life. You may be taking care of an elderly family member, managing more responsibilities at the office, and managing tantrums at once. This is a recipe for burn out, irritation, anger, anxiety, and guilt.",
        "As a former BigLaw attorney, I understand what overwhelm looks like. It looks like being told you have it all and wondering why you are still unfulfilled or struggling.",
      ],
    },
    {
      kind: "pairs",
      eyebrow: "What we work on",
      heading: "If we can’t change your schedule, what can we change?",
      items: [
        {
          title: "Your judgments and expectations of yourself",
          body: "You might be a perfectionist constantly struggling with guilt or imposter syndrome in multiple domains. Or you might expect yourself to never yell at your kids and be riddled with shame when you do. We’ll work to shift your perspective in a more helpful direction.",
        },
        {
          title: "Practical tools and skills",
          body: "Sometimes, you know you can do better. Let’s arm you with the tools to do so. This looks like practical strategies for managing children and strategies designed to lessen burnout.",
        },
        {
          title: "Emotional regulation skills",
          body: "You can manage your negative emotions better: reduce worry, reduce anger and irritability, reduce hopelessness. You can connect more with yourself and with others.",
        },
        {
          title: "Changing your core beliefs",
          body: "We can explore where your core beliefs come from and alter those narratives. How did you form that voice in your head? Is it your mom’s criticism? Your boss’s narratives of you? Wherever it comes from, if it’s not helpful, we can work to change it.",
        },
      ],
    },
    {
      kind: "prose",
      eyebrow: "The goal",
      heading: "You only get one life. How do you want to spend it?",
      paragraphs: [
        "You chose a particular career, a partner, and children likely because you thought they would make you happy. If that’s not happening, something needs to change. Often, that something is your perspective and the tools you have to manage your brain. Let’s help you make the most of what you have worked so hard to get.",
      ],
    },
    {
      kind: "faq",
      eyebrow: "Questions",
      heading: "Questions about getting started.",
      ids: ["scheduling", "employer", "what-to-expect", "frequency", "insurance"],
    },
    { kind: "outOfNetwork" },
  ],
  closing: {
    heading: "You’ve already taken the first step.",
    body: "It’s hard to invest the time and money needed to make a change. Let’s start by seeing if we’re a good fit. I offer a free consultation for you to ask questions and for us to discuss my approach and logistics.",
  },
  related: [{ label: "Therapy for adults with ADHD", href: "/adhd-therapy" }],
};

export const cliniciansPage: PageContent = {
  slug: "/for-clinicians",
  seoTitle: "For Referring Clinicians",
  seoDescription:
    "Referral information for psychiatrists, physicians, prescribers, and coaches. Telehealth therapy across New York State for working parents and adults with ADHD.",
  breadcrumb: "For Clinicians",
  hero: {
    eyebrow: "For psychiatrists, physicians, prescribers, and coaches",
    heading: "A therapy partner for your adult clients.",
    lead:
      "I provide individual psychotherapy by telehealth to adults located anywhere in New York State, with a focus on working parents in demanding careers, and on ADHD and executive functioning in professionals.",
  },
  sections: [
    {
      kind: "list",
      eyebrow: "Who I see",
      heading: "Adults who may be a good fit.",
      items: [
        "Working parents struggling with the competing demands of career and family",
        "Adults with ADHD, including those diagnosed in adulthood and those exploring whether ADHD fits",
        "Professionals whose executive functioning challenges affect their work",
        "Adults with co-occurring anxiety, depression, or burnout",
      ],
      columns: 1,
    },
    {
      kind: "pairs",
      eyebrow: "What I offer",
      heading: "Psychotherapy with practical executive functioning work.",
      items: [
        {
          title: "Approach",
          body: "CBT, ACT, Motivational Interviewing, and Solution-Focused Therapy, integrated with executive functioning strategies.",
        },
        {
          title: "Format",
          body: "Individual sessions by video for adults in New York State. Most clients begin weekly.",
        },
        {
          title: "Scheduling",
          body: "Flexible rescheduling on short notice.",
        },
        {
          title: "Insurance",
          body: "Out-of-network. I provide superbills and help clients verify their out-of-network benefits.",
        },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Background",
      heading: "Tanya Fridland, LCSW, JD.",
      paragraphs: [
        "I’m a New York licensed clinical social worker with an MSW from the Columbia University School of Social Work, where I specialized in Advanced Clinical Social Work Practice. Before becoming a therapist, I practiced as a BigLaw attorney in New York City after earning my JD at Harvard Law School.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Making a referral",
      heading: "How to refer.",
      paragraphs: [
        "The simplest route is for your client to book a free consultation through my online scheduling page. You’re also welcome to email me to introduce yourself or ask whether a referral would be a good fit.",
        "Please don’t include protected health information by email.",
      ],
    },
  ],
  closing: {
    heading: "Have a client in mind?",
    body: "Clients can book a free consultation directly. For questions about fit, email tanya@aldertreetherapy.com.",
  },
};


export const approachPage: PageContent = {
  slug: "/approach",
  seoTitle: "My Approach to Therapy: CBT, ACT and Executive Functioning",
  seoDescription:
    "A collaborative, strengths-based, practical approach to therapy that combines CBT, ACT, Motivational Interviewing, and Solution-Focused Therapy with executive functioning strategies.",
  breadcrumb: "Approach",
  hero: {
    eyebrow: "My approach",
    heading: "Empathy and solutions, balanced.",
    lead:
      "Therapy should meet your needs. That means having a space to vent and receive empathy and validation as well as a partner in finding solutions and strategies to help you meet your goals. My approach is collaborative and practical. We work to identify your strengths, increase your emotional resilience, and reach your goals.",
  },
  sections: [
    {
      kind: "pairs",
      eyebrow: "What I draw on",
      heading: "Evidence-based methods.",
      items: [
        {
          title: "Cognitive Behavioral Therapy (CBT)",
          body: "You logically know your emotions don’t match reality–you catastrophize, your thinking is all-or-nothing, you overgeneralize–but you can’t seem to stop. We’ll work to change your thoughts, actions, and feelings.",
        },
        {
          title: "Acceptance and Commitment Therapy (ACT)",
          body: "Sometimes your thinking isn’t distorted. Sometimes, the reality just sucks. We’ll work to help you deal with tough times.",
        },
        {
          title: "Motivational Interviewing (MI)",
          body: "You know change is needed. Whether you are reluctant to change, don’t know where to start, or think you need a push to get going, therapy starts from wherever you are.",
        },
        {
          title: "Solution-Focused Brief Therapy (SFBT)",
          body: "Especially if you have ADHD, sometimes you need some short-term wins to help propel you to your long-term goals. You can’t learn to swim while you’re actively drowning. We’ll discuss the rescue first and then we’ll build on that momentum.",
        },
        {
          title: "Executive Functioning Strategies for ADHD (EF)",
          body: "You need better strategies and systems to help you prioritize tasks, start tasks, keep focus, reduce distractions, stay organized, manage time, cope with impaired memory (working memory, short-term, and long-term!), resist impulses, and deal with emotional dysregulation.",
        },
      ],
    },
    {
      kind: "prose",
      eyebrow: "What sessions look like",
      heading: "Individualized and responsive to your needs.",
      paragraphs: [
        "Each client is different. Some may prefer more executive functioning strategies, some may be going through particularly difficult times, and some may want to do more introspection or look back at what formed their core beliefs and habits. Together, we’ll discuss what you need and when you need it. As circumstances change, as you reach the goals you had previously set, and as your needs change, therapy will adapt and change, too.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Anxiety and depression",
      heading: "When you’re carrying too much, your nervous system knows.",
      paragraphs: [
        "Anxiety can be your body’s response to acute or chronic stress. It can also be genetic, or a mixture of both. This can look like perfectionism, procrastination, trouble making decisions, physical tension held in your back or neck or chest, irritability, or a negative thought spiral. For people with ADHD, anxiety is often the result of trying to cope without adequate strategies or methods. Our goal is to stop anxiety from taking up so much of your time and energy.",
        "Depression can look like hopelessness, guilt, feelings of worthlessness, exhaustion, self-criticism, and losing joy or interest in what used to matter to you. Sometimes these symptoms are a result of burnout in a profession or other endeavor, especially when you have ADHD and it feels as though you are already working twice as hard to accomplish half as much as others. We’ll look at what’s underlying these feelings. We’ll also take small steps to help you build momentum for recovery.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Clinical tools",
      heading: "A diagnosis can be a tool and a starting point.",
      paragraphs: [
        "We’ll work collaboratively to determine if a diagnosis fits your symptoms. A diagnosis can provide helpful insight and point us in the right direction for change. But a diagnosis isn’t the whole picture. We’ll address the specific symptoms you are feeling and tailor therapy to change as your concerns change.",
      ],
    },
    {
      kind: "faq",
      eyebrow: "Questions",
      heading: "Questions about how we’ll work.",
      ids: ["what-to-expect", "different", "anxiety-depression", "frequency", "fit"],
    },
  ],
  closing: {
    heading: "See whether it’s a fit.",
    body: "A free consultation is the easiest way to get a feel for how I work and ask any questions you have.",
  },
  related: [
    { label: "Therapy for working parents", href: "/working-parents" },
    { label: "Therapy for adults with ADHD", href: "/adhd-therapy" },
  ],
};

export const aboutPage: PageContent = {
  slug: "/about",
  seoTitle: "About Tanya Fridland, LCSW, JD: Therapist and Former BigLaw Attorney",
  seoDescription:
    "Tanya Fridland, LCSW, JD, is a New York therapist and former BigLaw attorney with a JD from Harvard Law School and an MSW from Columbia, working with working parents and adults with ADHD.",
  breadcrumb: "About",
  hero: {
    eyebrow: "About Tanya",
    heading: "I know the pace because I’ve kept it myself.",
    lead:
      "I help adults who feel overwhelmed by the competing demands of work and family, ADHD, anxiety, burnout, or depression. Many of my clients work in high-pressure fields and struggle to keep up or feel satisfied by the life for which they have worked so hard. Together, we can identify your values and your priorities. We can put you back into the driver’s seat of your life.",
    portraitVariant: "seated",
  },
  sections: [
    { kind: "video", eyebrow: "Say hello", heading: "A quick introduction." },
    {
      kind: "prose",
      eyebrow: "Who I work with",
      heading: "Bright, capable people carrying a lot.",
      paragraphs: [
        "My clients often wish there were more than 24 hours in a day. They try to squeeze everything–a demanding job, kids, a social life, exercise–into too little time and end up feeling frustrated. They dislike the way their schedule causes them to feel irritated, anxious, and guilty, but they do not see a way to change things.",
        "I have a particular passion for helping adults with ADHD understand the way their brain works. With my clients who have ADHD, we work on skills and strategies focused on executive functioning and emotional regulation in many domains, including work, home life, and social activities.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Before I was a therapist",
      heading: "From BigLaw to therapy.",
      paragraphs: [
        "Before becoming a therapist, I practiced as an attorney at a large law firm in New York City. I remember often contemplating this popular quote: “Be careful what you set your heart upon–for it will surely become yours” (often attributed to James Baldwin or Ralph Waldo Emerson). Many of us are raised to reach for the top, and it is only once we approach or reach it that we question why we did so. Are we happy? Is this all there is? Why do the days blend together? Our elevator pitch of our life is great and our holiday cards might tout perfection, so why doesn’t it feel that way daily?",
        "My own experiences with ADHD, burnout, and becoming a parent led to my career transition. As a therapist, I am committed to helping working professionals identify their goals and reexamine their approaches to their lives. I believe if we are working this hard, we should feel satisfied and enriched by our day-to-day lives.",
      ],
    },
    { kind: "credentials", eyebrow: "Training and license", heading: "Education and credentials." },
    {
      kind: "prose",
      eyebrow: "Cultural humility",
      heading: "Your culture is welcome here.",
      paragraphs: [
        "Our cultures are inseparable from who we are. The communities in which we grew up and live are tied to our mental health. Our understanding of who we are and of what mental health is or should be is also culturally informed.",
        "As an immigrant from a non-western country, I can deeply empathize with the code-switching experience many multicultural clients have. I am committed to constantly educating myself on cultural differences and respecting and honoring the traditions important to my clients. Even if you didn’t grow up allowed to talk about “mental health,” you are welcome here.",
      ],
    },
    {
      kind: "photos",
      eyebrow: "My officemates",
      heading: "The rest of my team.",
      caption:
        "They mostly nap on the job, but they may stop by for an occasional visit. Their work-life balance is impeccable.",
      images: [
        {
          src: "/images/officemate-tabby-full.jpg",
          alt: "Tanya’s tabby cat lounging on a cat tree, gazing upward",
          width: 1200,
          height: 900,
        },
        {
          src: "/images/officemate-black-cat-full.jpg",
          alt: "Tanya’s black cat with yellow eyes peering through stair railings",
          width: 900,
          height: 1200,
        },
      ],
    },
    {
      kind: "prose",
      eyebrow: "What I hope for my clients",
      heading: "Meaningful and sustainable change.",
      paragraphs: [
        "I believe we can make lasting and impactful changes to the way you live. We can empower you with tools, make changes to your environment, and achieve short-term objectives that propel you to reach long-term goals.",
      ],
    },
  ],
  closing: {
    heading: "Let’s talk.",
    body: "A free consultation is a chance to share what brings you to therapy, ask questions, and see if we’re a good fit.",
  },
  related: [{ label: "My approach", href: "/approach" }],
};

export const insurancePage: PageContent = {
  slug: "/insurance",
  seoTitle: "Insurance and Out-of-Network Benefits",
  seoDescription:
    "Alder Tree Therapy is an out-of-network provider. Tanya Fridland, LCSW, JD, provides superbills for insurance reimbursement and helps clients verify their out-of-network benefits.",
  breadcrumb: "Insurance",
  hero: {
    eyebrow: "Insurance",
    heading: "Using your out-of-network benefits.",
    lead:
      "I’m an out-of-network provider and don’t bill insurance directly. Many clients use their out-of-network benefits to offset the cost of therapy, and I’ll help you understand yours before we begin.",
  },
  sections: [
    { kind: "outOfNetwork" },
    {
      kind: "prose",
      eyebrow: "Before your first session",
      heading: "We’ll sort it out together.",
      paragraphs: [
        "Insurance paperwork is one more thing on a long list. During your free consultation, we can talk through your plan, and I can help you verify your out-of-network benefits so you know what to expect before you start.",
      ],
    },
    {
      kind: "faq",
      eyebrow: "Questions",
      heading: "Questions about insurance.",
      ids: ["insurance", "employer", "fit"],
    },
  ],
  closing: {
    heading: "Have questions about your plan?",
    body: "Bring them to your free consultation, and we’ll go through them together.",
  },
};

export const faqPage: PageContent = {
  slug: "/faq",
  seoTitle: "Frequently Asked Questions",
  seoDescription:
    "Answers to common questions about therapy with Tanya Fridland, LCSW, JD: ADHD, working parents, anxiety and depression, scheduling, privacy, and out-of-network insurance.",
  breadcrumb: "FAQ",
  hero: {
    eyebrow: "Frequently asked questions",
    heading: "Answers before you book.",
    lead: "If your question isn’t here, you’re welcome to ask during a free consultation.",
    portrait: false,
  },
  sections: [
    {
      kind: "faq",
      eyebrow: "Getting started",
      heading: "Starting therapy.",
      ids: ["what-to-expect", "fit", "frequency", "scheduling", "virtual"],
    },
    {
      kind: "faq",
      eyebrow: "What I work with",
      heading: "Focus areas and approach.",
      ids: ["only-adhd", "anxiety-depression", "different", "modalities"],
    },
    {
      kind: "faq",
      eyebrow: "ADHD",
      heading: "Questions about ADHD.",
      ids: ["adhd-diagnosis", "accommodations", "organization-only", "coach-or-therapist", "medication"],
    },
    {
      kind: "faq",
      eyebrow: "Insurance and privacy",
      heading: "Insurance and privacy.",
      ids: ["insurance", "employer"],
    },
  ],
  closing: {
    heading: "Still have questions?",
    body: "A free consultation is a good place to ask them.",
  },
};

export const bookPage: PageContent = {
  slug: "/book",
  seoTitle: "Book a Free Consultation",
  seoDescription:
    "Book a free consultation with Tanya Fridland, LCSW, JD. Telehealth therapy for adults anywhere in New York State.",
  breadcrumb: "Book",
  hero: {
    eyebrow: "Getting started",
    heading: "Book a free consultation.",
    lead:
      "A free consultation is a chance to talk about what’s bringing you in, ask your questions, and see whether we’re a good fit. Choose a time that works for you on my online scheduling page.",
  },
  sections: [
    {
      kind: "list",
      eyebrow: "What we’ll cover",
      heading: "A short, low-pressure conversation.",
      items: [
        "What’s been hard lately, and what you’d like to feel different",
        "How I work, and whether my approach fits what you’re looking for",
        "Your out-of-network benefits, if you’d like help checking them",
        "Any questions you have about getting started",
      ],
      columns: 1,
    },
    {
      kind: "contact",
      eyebrow: "Prefer email?",
      heading: "You can also write to me.",
      intro: "If you have a question before booking, you’re welcome to email me.",
      note: "Email isn’t a secure way to share health information, so please keep details brief. We can talk about them during the consultation.",
    },
    {
      kind: "prose",
      eyebrow: "In an emergency",
      heading: "If you need help right now.",
      paragraphs: [
        "This practice can’t respond to emergencies. If you are in crisis or thinking about harming yourself, call or text 988 to reach the 988 Suicide & Crisis Lifeline, or call 911.",
      ],
    },
  ],
};

export const accessibilityPage: PageContent = {
  slug: "/accessibility",
  seoTitle: "Accessibility",
  seoDescription: "Accessibility statement for the Alder Tree Therapy website.",
  breadcrumb: "Accessibility",
  lastUpdated: "October 20, 2026",
  hero: {
    eyebrow: "Accessibility",
    heading: "Accessibility statement.",
    lead:
      "I want everyone to be able to use this website, including people who use screen readers, keyboard navigation, magnification, or other assistive technology.",
    portrait: false,
    booking: false,
  },
  sections: [
    {
      kind: "list",
      eyebrow: "How the site is built",
      heading: "Designed with accessibility in mind.",
      intro: "This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. It includes:",
      items: [
        "A “skip to main content” link and full keyboard navigation",
        "Text alternatives for meaningful images",
        "Color contrast that meets WCAG AA standards",
        "Clear headings and page structure for screen readers",
        "Pages and menus that work without JavaScript",
        "Reduced animation for visitors who turn on that setting",
      ],
      columns: 1,
    },
    {
      kind: "prose",
      eyebrow: "Third-party services",
      heading: "Online scheduling.",
      paragraphs: [
        "Consultations are booked through Jane, an outside scheduling service. Its accessibility is managed by Jane. If you have trouble booking, please email me and I’ll help you schedule another way.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Feedback",
      heading: "Tell me about a barrier.",
      paragraphs: [
        "If something on this site is hard to use, please email tanya@aldertreetherapy.com and describe what happened. I’ll work to fix it.",
      ],
    },
  ],
};

export const areasPage: PageContent = {
  slug: "/areas-served",
  seoTitle: "Telehealth Therapy Anywhere in New York State",
  seoDescription:
    "Tanya Fridland, LCSW, JD, provides telehealth therapy to adults in every county of New York State, from New York City, Long Island and Westchester to Albany, Syracuse, Rochester, Buffalo and the North Country.",
  breadcrumb: "Areas Served",
  hero: {
    eyebrow: "Areas served",
    heading: "Therapy by telehealth anywhere in New York State.",
    lead:
      "I hold sessions via HIPAA-compliant video platforms. If you’re physically located in New York State, you’re covered.",
  },
  sections: [
    {
      kind: "pairs",
      eyebrow: "Every region",
      heading: "All 62 counties, all ten regions.",
      intro: "Find your region below. Each one lists its counties and some of the cities and towns where my clients live and work.",
      items: nyRegions.map((r) => ({
        title: r.name,
        body: `Counties: ${r.counties.join(", ")}. Including ${r.places.join(", ")}.`,
      })),
    },
    {
      kind: "faq",
      eyebrow: "Questions",
      heading: "Questions about telehealth.",
      ids: ["virtual", "scheduling", "insurance"],
    },
  ],
  closing: {
    heading: "Therapy that meets you where you are.",
    body: "If you’re ready to start, I offer a free 20-minute consultation to see if we’re a good fit.",
  },
};

/** Every page built from this file, in the order they appear in the sitemap. */
export const builtPages = [
  parentsPage,
  adhdPage,
  approachPage,
  aboutPage,
  insurancePage,
  faqPage,
  bookPage,
  cliniciansPage,
  areasPage,
  accessibilityPage,
];
