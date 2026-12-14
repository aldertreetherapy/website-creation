/**
 * SITE CONTENT
 * ------------------------------------------------------------------
 * The homepage, navigation, FAQs and practice details live in this file.
 * Text for every other page (Working Parents, ADHD, Approach, About, Insurance, FAQ, Book, etc.) is in content/pages.ts.
 * To change wording, edit the text between the quotation marks and save.
 */

export const site = {
  practiceName: "Alder Tree Therapy",
  legalName: "Alder Tree Therapy LCSW PLLC",
  clinician: {
    name: "Tanya Fridland",
    pronouns: "she/her",
    credentials: "LCSW, JD",
    title: "Licensed Clinical Social Worker",
    licenseState: "New York",
    headshot: {
      src: "/images/tanya-fridland-lcsw-portrait.jpg",
      alt: "Tanya Fridland, LCSW, JD, smiling, in a navy sweater beside a sunlit window",
      width: 1000,
      height: 920,
    },
    /** Second headshot, used at the top of the About page. */
    seatedPhoto: {
      src: "/images/tanya-fridland-lcsw-seated.jpg",
      alt: "Tanya Fridland, LCSW, JD, seated on a sofa by a sunlit window, smiling",
      width: 400,
      height: 400,
    },
    /** Short introduction video. */
    video: {
      src: "/videos/tanya-fridland-intro.mp4",
      poster: "/images/tanya-fridland-intro-poster.jpg",
      width: 640,
      height: 360,
      title: "Meet Tanya Fridland, LCSW, JD",
      uploadDate: "2026-11-04",
      duration: "PT1M14S",
    },
    education: [
      {
        degree: "Master of Social Work (MSW)",
        school: "Columbia University School of Social Work",
        detail: "Advanced Clinical Social Work Practice",
      },
      { degree: "Juris Doctor (JD)", school: "Harvard Law School", detail: "" },
      { degree: "Bachelor of Arts (BA)", school: "Yale University", detail: "" },
    ],
  },
  url: "https://www.aldertreetherapy.com",
  bookingUrl: "https://aldertreetherapy.janeapp.com",
  bookingLabel: "Book a free consultation",
  email: "tanya@aldertreetherapy.com",
  serviceArea: "New York State",
  /**
   * Tanya's profiles on other sites. Search engines and AI tools use these to
   * confirm that all of these listings describe the same person and practice.
   * Add a new profile link on its own line, in quotes, followed by a comma.
   */
  profiles: [
    "https://www.therapyden.com/therapist/tanya-fridland-scarsdale-ny",
    "https://www.carenyc.org/10024/tanya-fridland-new-york-lcsw",
  ],
  scheduling: "Flexible rescheduling on short notice.",
  /**
   * What AI assistants are told about availability. Update this line whenever it changes.
   * Live openings are always on the Jane booking page.
   */
  availability: {
    acceptingNewClients: true,
    summary: "Accepting new clients. Free consultations can be booked online, and current openings are shown live on the booking page.",
  },
  description:
    "Telehealth therapy across New York State for working parents in demanding careers and professionals with ADHD, including anxiety, depression, and burnout. Tanya Fridland, LCSW, JD, is a former BigLaw attorney with a JD from Harvard Law School and an MSW from Columbia.",
} as const;

export const nav = [
  { label: "Working Parents", href: "/working-parents" },
  { label: "ADHD", href: "/adhd-therapy" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Insurance", href: "/insurance" },
  { label: "Articles", href: "/articles" },
  { label: "FAQ", href: "/faq" },
] as const;

/** Reused wherever out-of-network benefits are explained. */
export const outOfNetwork = {
  eyebrow: "Using your insurance",
  heading: "How out-of-network benefits work.",
  lead:
    "I’m an out-of-network provider. Many insurance plans reimburse part of the cost of therapy. I’ll help verify your coverage before we begin.",
  steps: [
    {
      title: "We verify your benefits",
      body: "Before our first session, I can verify your out-of-network benefits.",
    },
    {
      title: "I provide a superbill",
      body: "Each month, I will send you a superbill for the sessions we’ve had that month. You can submit this to your insurance for reimbursement directly or use Reimbursify, a service I offer to help simplify and expedite this process.",
    },
    {
      title: "You get reimbursed",
      body: "Your insurance reimburses you according to the superbills submitted.",
    },
  ],
  note: "Reimbursement depends on your plan and isn’t guaranteed.",
} as const;

export const home = {
  hero: {
    eyebrow: "Telehealth therapy for adults across New York State",
    heading: "You know you’re capable of more. But, your plate already seems too full.",
    lead:
      "I’m Tanya Fridland, a therapist and former BigLaw attorney. I work with high-achieving professionals who are overwhelmed by their to-do list, causing them anxiety and guilt and spiraling into irritation and anger with loved ones. My clients don’t only need empathy; they need strategies for managing their emotions and systems that work better for their brains, especially for those with ADHD.",
    secondaryCta: { label: "See how I work", href: "#approach" },
    facts: [
      "By video, anywhere in New York State",
      "Flexible rescheduling",
      "Out-of-network, with superbills provided",
    ],
    figureCaption: "Alnus glutinosa, the common alder",
    credentialLine: "Former BigLaw attorney · JD, Harvard Law School · MSW, Columbia",
  },

  recognition: {
    eyebrow: "Sound Familiar?",
    heading: "From the outside, it looks like you’re managing.",
    items: [
      "You complete work assignments well enough, but you’re exhausted at the end of the day.",
      "It’s a struggle to keep your head above water at work.",
      "You’re irritable and angry at home.",
      "Your partner, your children, or your loved ones sometimes get the worst of you.",
      "You know exactly what you need to do, but you just can’t get yourself to do it consistently.",
      "The to-do list feels like a game of whack-a-mole that you’re constantly losing.",
      "You wonder if everyone else struggles as hard as you are struggling.",
    ],
    closing:
      "It doesn’t need to be this way. You’re not failing; your systems and strategies are failing you.",
  },

  paths: {
    eyebrow: "Who I work with",
    heading: "I know what it’s like to appear high-functioning and struggle on the inside.",
    items: [
      {
        label: "For working professionals",
        title: "Your career demands 100%, and your loved ones do, too",
        body:
          "There are never enough hours in the day and there is never enough patience left for both your work and your family. It seems you’re always letting someone down. We’ll work on a new approach to help you feel fulfilled and at peace when “balance” feels unachievable.",
        href: "/working-parents",
        cta: "Therapy for working professionals",
      },
      {
        label: "For clients with ADHD",
        title: "ADHD and the ADHD-curious",
        body:
          "You work twice as hard (in occasional sprints) to achieve half of your goals. You’re either at 200% or 0%. The guilt and anxiety come in cycles. What if we reimagined The Tortoise and The Hare? Slow and Steady doesn’t have to win the race. With new systems and strategies in place, The Hare can have its success story, too.",
        href: "/adhd-therapy",
        cta: "Therapy for ADHD",
      },
    ],
    also:
      "Many adults have more than one concern bringing them to therapy. I also work with clients who struggle with anxiety, depression, burnout, chronic pain or health conditions, social anxiety, relationship difficulties, and life transitions.",
    scope: "I offer individual therapy for adults.",
  },

  approach: {
    eyebrow: "My approach",
    heading: "I offer solutions alongside empathy.",
    lead:
      "Many of my clients have found that talk therapy alone isn’t enough. Finding validation and empathy in another human is invaluable. But, it’s only half the battle. We will also discuss coping strategies, emotional regulation and distress tolerance skills, executive functioning tools, and other creative solutions.",
    methodsIntro: "Modalities I draw from include:",
    methods: [
      {
        name: "Cognitive Behavioral Therapy",
        abbr: "CBT",
        plain:
          "You logically know your emotions don’t match reality–you catastrophize, your thinking is all-or-nothing, you overgeneralize–but you can’t seem to stop. We’ll work to change your thoughts, actions, and feelings.",
      },
      {
        name: "Acceptance and Commitment Therapy",
        abbr: "ACT",
        plain:
          "Sometimes your thinking isn’t distorted. Sometimes, the reality just sucks. We’ll work to help you deal with tough times.",
      },
      {
        name: "Motivational Interviewing",
        abbr: "MI",
        plain:
          "You know change is needed. Whether you are reluctant to change, don’t know where to start, or think you need a push to get going, therapy starts from wherever you are.",
      },
      {
        name: "Solution-Focused Brief Therapy",
        abbr: "SFBT",
        plain:
          "Especially if you have ADHD, sometimes you need some short-term wins to help propel you to your long-term goals. You can’t learn to swim while you’re actively drowning. We’ll discuss the rescue first and then we’ll build on that momentum.",
      },
      {
        name: "Executive Functioning Strategies for ADHD",
        abbr: "EF",
        plain:
          "You need better strategies and systems to help you prioritize tasks, start tasks, keep focus, reduce distractions, stay organized, manage time, cope with impaired memory (working memory, short-term, and long-term!), resist impulses, and deal with emotional dysregulation.",
      },
    ],
    link: { label: "More about my approach", href: "/approach" },
  },

  about: {
    eyebrow: "About Tanya",
    heading: "I believe therapy can and should change your life.",
    paragraphs: [
      "Before becoming a therapist, I practiced law at a large firm in New York City. I know the pressures of being “on” 24/7 at work while trying to maintain a home life.",
      "My own experiences with motherhood and ADHD also affect how I show up for my clients. I know what it’s like to juggle important responsibilities and struggle to maintain emotional composure.",
    ],
    credentialsHeading: "Training and license",
    credential: "Licensed Clinical Social Worker (LCSW), New York State",
    link: { label: "Read my story", href: "/about" },
  },

  process: {
    eyebrow: "Getting started",
    heading: "How to begin.",
    steps: [
      {
        title: "Book a free consultation",
        bookingButton: true,
        body:
          "Research shows that whether we’re a good fit is the most important factor for progress in therapy. Schedule a free consultation with me to tell me what brings you to therapy, ask questions about my approach, and get help verifying your out-of-network benefits.",
      },
      {
        title: "Start meeting weekly",
        bookingButton: false,
        body:
          "Weekly sessions help us build rapport, build a foundation, and address immediate and long-term goals.",
      },
      {
        title: "Adjust as you go",
        bookingButton: false,
        body:
          "Plans change. I offer flexible rescheduling on short notice. This in particular has been beneficial for working professionals and parents of young children.",
      },
    ],
  },

  details: {
    eyebrow: "Practical details",
    heading: "The where, when, and how.",
    items: [
      { term: "Format", detail: "Individual therapy for adults, by video." },
      {
        term: "Where",
        detail:
          "For clients located anywhere in New York State: all 62 counties, including New York City, Long Island, the Hudson Valley, the Capital Region, the North Country, Central New York, the Southern Tier, the Finger Lakes, and Western New York.",
      },
      { term: "Scheduling", detail: "Flexible rescheduling, even on short notice." },
      {
        term: "Insurance",
        detail:
          "I’m an out-of-network provider. I provide superbills and have a service called Reimbursify, which helps you with submitting your out-of-network claims and streamlining reimbursement.",
      },
    ],
    link: { label: "See all areas served", href: "/areas-served" },
  },

  faq: {
    eyebrow: "Questions",
    heading: "Common questions.",
    // These IDs refer to entries in `faqs` below.
    ids: ["scheduling", "employer", "adhd-diagnosis", "accommodations", "coach-or-therapist"],
    link: { label: "See all questions", href: "/faq" },
  },

  closing: {
    heading: "Ready to talk it through?",
    body: "A free consultation is the simplest way to see whether working together makes sense.",
  },
} as const;

/** Full FAQ list. Pages pick the ones they show by ID. */
export const faqs = [
  {
    id: "adhd-diagnosis",
    q: "Do I need an ADHD diagnosis before starting therapy?",
    a: "No. If you believe a diagnosis may be beneficial, we can discuss the process of obtaining one and do screening tests to evaluate your likelihood of having ADHD. Many of my clients want more than just a diagnosis, though. We can work together to determine the root of your struggles and decide how best to address them. This means exploring your symptoms, your history, your goals, and the obstacles you face.",
  },
  {
    id: "accommodations",
    q: "Do you provide letters for ADHD accommodations for work or school?",
    a: "Yes. Many of my clients thrive with school accommodations such as longer testing time, quiet testing environments, and extended deadlines. If you need a letter requesting necessary accommodations for school or work, I am happy to work on such a letter with you.",
  },
  {
    id: "coach-or-therapist",
    q: "Should I see an ADHD coach or a therapist?",
    a: "ADHD is more than an executive functioning disorder. It can include emotional dysregulation and lead to intense guilt and anxiety. I incorporate teaching executive functioning skills and strategies with addressing your emotional and cognitive needs with traditional therapy techniques. This approach ensures we treat you holistically rather than piecemeal.",
  },
  {
    id: "medication",
    q: "Do you prescribe ADHD medication?",
    a: "No, only a licensed prescriber (psychiatrist or nurse practitioner, for example) can prescribe medication. I can connect you with prescribers, coordinate treatment with your prescriber, and help you track your symptoms and side effects on medication to report back to your prescriber.",
  },
  {
    id: "employer",
    q: "Will my employer know I’m in therapy?",
    a: "I don’t share information about you with your workplace without your written permission (should you want me to do so).",
  },
  {
    id: "anxiety-depression",
    q: "Do you work with anxiety and depression?",
    a: "Yes. Anxiety and depression are common among my clients. They often show up alongside high pressures, burnout, and perfectionism. Sometimes anxious symptoms are acute and show up only in certain circumstances, like demanding periods during work or family gatherings, and sometimes the anxiety is generalized, always there in the background. For depression as well, many clients have short periods of intense depression and others may have felt the symptoms of depression for years. The treatment is not always the same, but it is important that we do not view these diagnoses as permanent and untouchable. There is always hope for change.",
  },
  {
    id: "what-to-expect",
    q: "What can I expect in therapy?",
    a: "Each client’s needs are different, so therapy is a tailored experience. Our first session is an intake, where I’ll ask about your goals, concerns, strengths, background, and support systems. From there, we’ll design a treatment plan to help you reach your goals. We’ll tackle unexpected challenges as they come up. I welcome feedback along the way: it’s your time, and I want to make sure we make the most of it.",
  },
  {
    id: "different",
    q: "How is your approach different?",
    a: "My approach differs from many therapists’ in several ways. First, you will never feel as though you spend all of session speaking with no meaningful response except a listening ear. Of course, empathy and validation are important, but I believe my clients come to therapy to see meaningful change in their lives in addition to being heard. Second, I draw from evidence-based approaches like Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), Motivational Interviewing (MI), Solution-Focused Brief Therapy (SFBT), and also include executive functioning support. Executive functioning support can be critical when ADHD or depression stymie action; building short-term wins can help gain long-term momentum and drive sustainable change.",
  },
  {
    id: "only-adhd",
    q: "Do you only work with people who have ADHD?",
    a: "No. My clients are mainly working professionals–particularly parents–and adults with ADHD. Many high-functioning professionals, including those with ADHD, also have anxiety or depression at different points of their lives. Or, they may struggle with life transitions, chronic illness, caring for elders or children, or managing relationships. All of these are areas of focus for me. Your therapy journey will be tailored to your needs.",
  },
  {
    id: "organization-only",
    q: "I have ADHD. Will therapy just be about organization and time management?",
    a: "No. ADHD is about more than organization and time management. And, you are a whole person, not a diagnosis. We will work with the whole picture, focusing on the goals that are important to you. That can look like dealing with the anxiety, guilt, or hopelessness that sometimes accompany executive dysfunction. It can look like teaching skills and strategies that will help you to start tasks more easily, organize your day, and manage time. It can look like addressing needs apart from ADHD as well.",
  },
  {
    id: "modalities",
    q: "What types of therapy do you use?",
    a: "I draw from many evidence-based modalities, including Acceptance and Commitment Therapy (ACT), Cognitive Behavioral Therapy (CBT), Motivational Interviewing (MI), Solution-Focused Brief Therapy (SFBT), and others. I also teach strategies and skills aimed at improving executive functioning. Each client’s needs are different, so I adapt what we use depending on your needs.",
  },
  {
    id: "frequency",
    q: "How often will we meet?",
    a: "We’ll start with weekly sessions. As you make progress or your needs change, we can discuss moving to less frequent sessions.",
  },
  {
    id: "scheduling",
    q: "Can therapy fit around a demanding work schedule?",
    a: "Yes, most of my clients fit therapy into their lunch hour or remote work days. I know work and family obligations can pop up at the last minute, so I’m also happy to reschedule when plans change.",
  },
  {
    id: "virtual",
    q: "Do you offer virtual therapy?",
    a: "Yes, we will meet virtually by video for each session.",
  },
  {
    id: "insurance",
    q: "Do you accept insurance?",
    a: "I’m an out-of-network provider, and I can provide you with superbills for insurance reimbursement. I also offer Reimbursify, a service that assists with submitting my superbills to your insurance for easy reimbursement. If you’re curious, I can help you verify your out-of-network benefits.",
  },
  {
    id: "fit",
    q: "How do I know if we’re a good fit?",
    a: "The best way to tell if we’re a good fit is to have a free consultation and see one another by video to speak. Fit is one of the most important criteria for success in therapy.",
  },
] as const;

export type FaqId = (typeof faqs)[number]["id"];

export const footer = {
  crisis:
    "If you are in crisis or thinking about harming yourself, call or text 988 to reach the 988 Suicide & Crisis Lifeline, or call 911. This practice can’t respond to emergencies.",
  emailNote: "Please don’t include health details by email. We can discuss them in session.",
  affirming: "LGBTQIA+ affirming. All identities are welcome here.",
  extraLinks: [
    { label: "Book a consultation", href: "/book" },
    { label: "Areas served", href: "/areas-served" },
    { label: "For clinicians", href: "/for-clinicians" },
  ],
  legalLinks: [
    { label: "Accessibility", href: "/accessibility" },
  ],
} as const;
