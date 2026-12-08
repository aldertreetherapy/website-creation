/**
 * ARTICLES
 * Each article is a list of sections. A section can have a heading,
 * paragraphs, and an optional bulleted list. Edit the text between quotes.
 *
 * Endnotes: write {{1}}, {{2}}, ... in the text where a citation goes.
 * Each number links to the matching entry in `notes` (1 = first entry).
 */

export type ArticleSection = { heading?: string; paragraphs?: string[]; list?: string[]; after?: string[] };

export type ArticleNote = { citation: string; url: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "Working parents" | "ADHD" | "Insurance";
  published: string; // YYYY-MM-DD
  readingMinutes: number;
  intro?: string;
  sections: ArticleSection[];
  notes?: ArticleNote[];
};

export const articles: Article[] = [
  {
    slug: "how-to-be-less-irritable-with-your-children",
    title: "How to Be Less Irritable with Your Children",
    description:
      "Practical ways for busy parents to snap less: letting go of perfection, bringing kids along on chores, modeling calming skills out loud, repairing with an apology, and real self-care.",
    category: "Working parents",
    published: "2026-12-07",
    readingMinutes: 5,
    sections: [
      {
        paragraphs: [
          "As a parent, you wear multiple hats each day. You might be the cook, the chauffeur, the entertainer, the coordinator, the administrator, the doctor, and so on. How, when you are supposed to be all things to all people all the time, are you ever meant to relax enough to model the emotional regulation you wish to model for your children? How are you meant to make space to meditate and journal when your child awakens before the sun? And if you do not make time to do so, how can you stop snapping at your children out of anger and chastising yourself for it?",
          "We’ve all heard the advice: you cannot pour from an empty cup, put on your own oxygen mask first, self-care is important. It’s one thing to want to implement it and another thing to know how to do so.",
        ],
      },
      {
        heading: "First, we must accept that trade-offs are necessary.",
        paragraphs: [
          "It’s a hard truth to swallow. You cannot make a perfectly balanced dinner for your child every day, provide an enriching environment 24/7, work your full or part-time job or take care of your home, clean up each mess, and follow each parenting recommendation every day. Some days will look better than others. Some days you’ll be sick. Some days you won’t have slept well. Some children are pickier than others. Sometimes you’ll order a pizza. The sooner you can accept that perfection is unattainable, the sooner you can forgive yourself for being human and try for “good enough.” That can look differently for everyone: it can look like watching a movie together even though you haven’t read to your child like you planned. It can look like raiding the fridge for cheese slices and grapes instead of chopping onions for the dinner you had planned. It can look like making a bigger mess instead of tidying up. Each time you let go of an expectation that would otherwise overwhelm you, you give your nervous system a chance to recover.",
        ],
      },
      {
        heading: "We can include children in our errands and chores.",
        paragraphs: [
          "The first step to this, of course, is accepting that doing the laundry with your child will be messier and take longer than it would for you alone. Going to the post office will take longer and will involve more steps. But, putting off all tasks like dishes and grocery shopping until you have childcare or your child is asleep is a recipe for burn out. You do not need to include your child in every adult errand and chore, but it is worth asking what you can check off your list at the same time as caring for your child. Maybe that means skipping library music time in favor of going to drop off a package. Maybe that means having your child “help” you prepare lunch by chopping a cucumber rather than both of you building with blocks. Research shows that children benefit from being included in adult tasks.{{1}} You benefit from a shorter to-do list in your free time. What can come off your plate while you are with your children?",
        ],
      },
      {
        heading: "We can model emotional regulation.",
        paragraphs: [
          "What would you ask your child to do when they are feeling angry or frustrated? Would you coach them through taking deep breaths,{{2}} ask them to do box breathing,{{3}} tell them to try muscle relaxation,{{4}} try the 5-4-3-2-1 calming method,{{5}} give them exposure to cold water,{{6}} or tell them to name what they are feeling?{{7}} All of these methods, somatic and cognitive, have been shown to help us regulate and calm our nervous systems. Sometimes, we need to take a break alone and do them ourselves. But if it is accessible, let’s talk through this and model it for our children. Try this: “I’m feeling frustrated right now. I’m going to try taking deep breaths to see if that will help me feel less frustrated. Would you like to join me?” Or try this: “I’m feeling angry. I’m going to try something called the 5-4-3-2-1 method. You can do it with me if you’d like to.” Children will learn from what you do much more so than from what you say.{{8}}{{9}}",
        ],
      },
      {
        heading: "We can apologize, even when it seems too late.",
        paragraphs: [
          "Every parent has moments they regret. Every parent has felt overwhelmed and wished they could take back a word or action. It’s never too late to apologize, even if it feels like it is. You can always model to your children what you would like for them to do as well. For example, “I want to apologize for what I said yesterday. I know it’s a day later, and everything is calmer now, but I still want to say I’m sorry for what I said yesterday. I was angry, and I yelled. I should have taken some time to calm down first and then spoken to you. I will do my best to do that differently next time. It wasn’t your fault that I yelled. I’m sorry.” Show your children what an apology looks like. Show them that it’s better late than never.",
        ],
      },
      {
        heading: "We can spend our scarce free time on true self-care.",
        paragraphs: [
          "Somewhere in the discourse, self-care has become synonymous with a spa day or with spending money. The reality is that taking care of your own needs is something you already do to some extent, and it doesn’t need to look like a complicated regimen. Taking care of your needs means prioritizing getting consistent sleep and enough sleep, eating enough and eating nutritious food, moving your body—both aerobically and for strength, spending time outdoors, and socializing with people who give you a sense of belonging and community.{{10}}{{11}}{{12}}{{13}} You do not need to do all of these perfectly. Improving any of them will improve your mood and lessen your overwhelm. Do what you can when you can and forgive yourself when you slip. Parenting is a marathon, not a sprint.",
          "In case this reads like another list of to-dos, you should also know one more thing: your trying is already a large step in the right direction. You do not need to be perfect. You just need to be a good enough parent. Most likely, you already are.",
        ],
      },
    ],
    notes: [
      {
        citation: "Tepper, D. L., Howell, T. J., & Bennett, P. C. (2022). Executive functions and household chores: Does engagement in chores predict children’s cognition? Australian Occupational Therapy Journal, 69(5), 585–598. (Children who did more chores had better working memory and inhibition. The study shows a link, not proof that chores cause the benefit.)",
        url: "https://doi.org/10.1111/1440-1630.12822",
      },
      {
        citation: "Cleveland Clinic. (n.d.). Diaphragmatic breathing. (Step-by-step instructions for deep “belly” breathing.)",
        url: "https://my.clevelandclinic.org/health/articles/9445-diaphragmatic-breathing",
      },
      {
        citation: "Cleveland Clinic. (2021, August 17). How box breathing can help you destress.",
        url: "https://health.clevelandclinic.org/box-breathing-benefits",
      },
      {
        citation: "Cleveland Clinic. (n.d.). Everything you need to know about progressive muscle relaxation.",
        url: "https://health.clevelandclinic.org/progressive-muscle-relaxation-pmr",
      },
      {
        citation: "Cleveland Clinic. (2026, August 19). A step-by-step look at the 5-4-3-2-1 grounding technique.",
        url: "https://health.clevelandclinic.org/54321-grounding-technique",
      },
      {
        citation: "Ochsner Health. (n.d.). Mammalian dive reflex: A cool way to reduce stress, anxiety and panic attacks. (Explains the dive reflex and how to use cold water on the face.)",
        url: "https://blog.ochsner.org/articles/mammalian-dive-reflex-a-cool-way-to-reduce-stress-anxiety-and-panic-attacks/",
      },
      {
        citation: "Greater Good in Action, Greater Good Science Center, UC Berkeley. (n.d.). Naming your emotions.",
        url: "https://ggia.berkeley.edu/practice/naming_your_emotions",
      },
      {
        citation: "Corriveau, K. H., Min, G., Chin, J., & Doan, S. (2016). Do as I do, not as I say: Actions speak louder than words in preschoolers learning from others. Journal of Experimental Child Psychology, 143, 179–187. (About children copying an adult’s self-regulation strategies.)",
        url: "https://doi.org/10.1016/j.jecp.2015.10.006",
      },
      {
        citation: "Morris, A. S., Silk, J. S., Steinberg, L., Myers, S. S., & Robinson, L. R. (2007). The role of the family context in the development of emotion regulation. Social Development, 16(2), 361–388.",
        url: "https://doi.org/10.1111/j.1467-9507.2007.00389.x",
      },
      {
        citation: "Firth, J., Solmi, M., Wootton, R. E., Vancampfort, D., Schuch, F. B., Hoare, E., Gilbody, S., Torous, J., Teasdale, S. B., Jackson, S. E., Smith, L., Eaton, M., Jacka, F. N., Veronese, N., Marx, W., Ashdown-Franks, G., Siskind, D., Sarris, J., Rosenbaum, S., Carvalho, A. F., & Stubbs, B. (2020). A meta-review of “lifestyle psychiatry”: The role of exercise, smoking, diet and sleep in the prevention and treatment of mental disorders. World Psychiatry, 19(3), 360–380. (Sleep, food, and exercise.)",
        url: "https://doi.org/10.1002/wps.20773",
      },
      {
        citation: "Gordon, B. R., McDowell, C. P., Hallgren, M., Meyer, J. D., Lyons, M., & Herring, M. P. (2018). Association of efficacy of resistance exercise training with depressive symptoms: Meta-analysis and meta-regression analysis of randomized clinical trials. JAMA Psychiatry, 75(6), 566–576. (Strength training.)",
        url: "https://doi.org/10.1001/jamapsychiatry.2018.0572",
      },
      {
        citation: "White, M. P., Alcock, I., Grellier, J., Wheeler, B. W., Hartig, T., Warber, S. L., Bone, A., Depledge, M. H., & Fleming, L. E. (2019). Spending at least 120 minutes a week in nature is associated with good health and wellbeing. Scientific Reports, 9, 7730. (Time outdoors.)",
        url: "https://doi.org/10.1038/s41598-019-44097-3",
      },
      {
        citation: "Wickramaratne, P. J., Yangchen, T., Lepow, L., et al. (2022). Social connectedness as a determinant of mental health: A scoping review. PLOS ONE, 17(10), e0275004. (Social connection and belonging.)",
        url: "https://doi.org/10.1371/journal.pone.0275004",
      },
    ],
  },
  {
    slug: "is-adhd-an-evolutionarily-adaptive-trait",
    title: "Is ADHD an Evolutionarily Adaptive Trait?",
    description:
      "Why people with ADHD can be remarkably good at some things and struggle with others, what the evolutionary theory of ADHD suggests, and how therapy helps in the modern world.",
    category: "ADHD",
    published: "2026-11-12",
    readingMinutes: 5,
    sections: [
      {
        heading: "The juxtapositions",
        paragraphs: [
          "You seem to be bizarrely good at some things and quite awful at others. You are great at noticing a weird noise in a room while you’re trying to take a test and quite awful at concentrating on a boring task. You love exploring and adventures but sometimes you’re put off by unfamiliar textures and tastes. You are remarkably clear-headed in emergencies but cannot seem to stick to a daily routine. Some days you struggle to stay awake and alert during daytime but find yourself wide awake and energetic at night despite a lack of sleep.",
        ],
      },
      {
        heading: "Disabled, or simply different?",
        paragraphs: [
          "Have you ever heard ADHD described as a disability and thought it only half applied to you? One emerging theory is that ADHD is actually an evolutionarily adaptive trait.{{1}}{{2}}{{3}}{{4}} Most people with ADHD have noticed that while they may perform worse than neurotypical peers on certain tasks, they actually outperform neurotypical peers on others. Some of these tasks almost certainly sustained communities and tribes and propelled advancements in human understanding and technology. Diversity is valuable in a tribe, and early humans with ADHD may have contributed in valuable ways.",
          "Some examples of how ADHD could have been useful:",
        ],
        list: [
          "Being easily distractible by outside stimuli means noticing nearby predators or attackers faster",
          "Hyperfocus to the point of neglecting basic needs (eating, drinking, bathroom needs) could have been useful to complete tasks requiring persistent concentration, like hunting{{5}}{{6}}",
          "Sensitivities to food of unfamiliar texture or taste could have kept people safe from rotten foods or poisonous new foods{{7}}{{8}}",
          "Fidgeting and sensory seeking actions could have led to the development of crafts like knitting, weaving, and pottery",
          "Having a shifted sleep schedule and trouble sleeping at night could have helped with protecting a tribe from attackers or large predators at night{{9}}{{10}}",
          "Having trouble finishing tasks could have helped when tasks needed to be imagined, described, and then delegated",
          "Creativity and seeking auditory stimulation could have led to the development of music and various art forms and perpetuated the tradition of oral history storytelling{{11}}{{12}}",
          "Emotional hyperawareness and rejection sensitivity could have been useful for maintaining social connections and community cohesion{{13}}{{14}}",
          "Being a social chameleon could have helped with mediating situations or connecting with neighboring tribes",
        ],
      },
      {
        heading: "What about the modern world?",
        paragraphs: [
          "Most of us no longer live in tribes, so how does ADHD play out in the modern context? We know that ADHD is over-represented among entrepreneurs and in the incarcerated population. People with ADHD traits are more likely to start their own businesses.{{15}} Incarcerated adults have ADHD at about five times the rate of the general population.{{16}}{{17}} Why might this be the case?",
          "Depending on the context, ADHD can be an advantage or a disability:",
        ],
        list: [
          "Seeking stimulation and novelty can play out as devising new ideas and innovations that drive success at a large company or as risk-taking behavior that leads one to commit crime.",
          "Hyperfocus on a niche interest can be a huge asset in STEM fields and a large disability if it distracts from a job that you were hired to do.",
          "Sensitivities to stimuli can be seen as eccentric and innovative (the boss wearing casual attire to the office when everyone else is wearing business attire) or as undesirable in the workplace (who would want to be the person who cannot eat anything at a work dinner?)",
          "Fidgeting can look like motivation and energy (an executive pacing in a room, swiveling in a chair, or constantly on the move) or distracting (doodling in a meeting)",
          "Having a shifted sleep schedule can make one appear productive (Wow! This person is answering emails at 2am!) or unproductive (“I can’t believe they are late again…”)",
          "Having trouble finishing tasks can be an asset (like an executive who needs to be able to delegate) or a liability (like an associate who can’t seem to finish any project on time)",
        ],
        after: [
          "Context is everything with ADHD. Most traits associated with ADHD are not inherently advantages or disadvantages in all contexts.",
        ],
      },
      {
        heading: "What do we do with this information?",
        paragraphs: [
          "Most of us frequently need to finish tasks we find unpleasant. Most of us cannot simply follow our whims to do whatever we please when we please. So how can we harness the advantages of ADHD while coping with the disabling aspects of it? This is where therapy and practicing executive functioning skills are crucial, in addition, of course, to medication where it is warranted, desired, and accessible.{{18}}{{19}} Therapy can help identify what environments are best suited for you long-term (what careers, what sorts of hobbies, what schedules can look like) as well as how to cope with difficult circumstances. If we cannot eliminate undesirable tasks, we can at least decrease the on-ramp for them, make the physical environment more conducive to work, practice executive functioning strategies and skills, and troubleshoot when needed.",
          "Research shows us that therapy can increase productivity and improvement in people with ADHD and that the effects of therapy lasted even after sessions ended.{{20}}{{21}} Many of my clients harness the power of both. Imagine what might happen if you did.",
        ],
      },
    ],
    notes: [
      {
        citation: "Hartmann, T. (1993). Attention Deficit Disorder: A Different Perception. Underwood-Miller. (The original “hunter versus farmer” theory.)",
        url: "https://www.goodreads.com/book/show/278998",
      },
      {
        citation: "Williams, J., & Taylor, E. (2006). The evolution of hyperactivity, impulsivity and cognitive diversity. Journal of the Royal Society Interface, 3(8), 399–413.",
        url: "https://doi.org/10.1098/rsif.2005.0102",
      },
      {
        citation: "Eisenberg, D. T. A., Campbell, B., Gray, P. B., & Sorenson, M. D. (2008). Dopamine receptor genetic polymorphisms and body composition in undernourished pastoralists: An exploration of nutrition indices among nomadic and recently settled Ariaal men of northern Kenya. BMC Evolutionary Biology, 8, 173.",
        url: "https://doi.org/10.1186/1471-2148-8-173",
      },
      {
        citation: "Barack, D. L., Ludwig, V. U., Parodi, F., Ahmed, N., Brannon, E. M., Ramakrishnan, A., & Platt, M. L. (2024). Attention deficits linked with proclivity to explore while foraging. Proceedings of the Royal Society B, 291(2017), 20222584.",
        url: "https://doi.org/10.1098/rspb.2022.2584",
      },
      {
        citation: "Hupfeld, K. E., Abagis, T. R., & Shah, P. (2019). Living “in the zone”: Hyperfocus in adult ADHD. ADHD Attention Deficit and Hyperactivity Disorders, 11(2), 191–208.",
        url: "https://doi.org/10.1007/s12402-018-0272-y",
      },
      {
        citation: "Ashinoff, B. K., & Abu-Akel, A. (2021). Hyperfocus: The forgotten frontier of attention. Psychological Research, 85(1), 1–19.",
        url: "https://doi.org/10.1007/s00426-019-01245-8",
      },
      {
        citation: "Bijlenga, D., Tjon-Ka-Jie, J. Y. M., Schuijers, F., & Kooij, J. J. S. (2017). Atypical sensory profiles as core features of adult ADHD, irrespective of autistic symptoms. European Psychiatry, 43, 51–57.",
        url: "https://doi.org/10.1016/j.eurpsy.2017.02.481",
      },
      {
        citation: "Panagiotidi, M., Overton, P. G., & Stafford, T. (2018). The relationship between ADHD traits and sensory sensitivity in the general population. Comprehensive Psychiatry, 80, 179–185.",
        url: "https://doi.org/10.1016/j.comppsych.2017.10.008",
      },
      {
        citation: "Van Veen, M. M., Kooij, J. J. S., Boonstra, A. M., Gordijn, M. C. M., & Van Someren, E. J. W. (2010). Delayed circadian rhythm in adults with attention-deficit/hyperactivity disorder and chronic sleep-onset insomnia. Biological Psychiatry, 67(11), 1091–1096.",
        url: "https://doi.org/10.1016/j.biopsych.2009.12.032",
      },
      {
        citation: "Samson, D. R., Crittenden, A. N., Mabulla, I. A., Mabulla, A. Z. P., & Nunn, C. L. (2017). Chronotype variation drives night-time sentinel-like behaviour in hunter–gatherers. Proceedings of the Royal Society B, 284(1858), 20170967. (About varied sleep schedules in a hunter-gatherer group generally, not ADHD specifically.)",
        url: "https://doi.org/10.1098/rspb.2017.0967",
      },
      {
        citation: "White, H. A., & Shah, P. (2011). Creative style and achievement in adults with attention-deficit/hyperactivity disorder. Personality and Individual Differences, 50(5), 673–677.",
        url: "https://doi.org/10.1016/j.paid.2010.12.015",
      },
      {
        citation: "Boot, N., Nevicka, B., & Baas, M. (2020). Creativity in ADHD: Goal-directed motivation and domain specificity. Journal of Attention Disorders, 24(13), 1857–1866.",
        url: "https://doi.org/10.1177/1087054717727352",
      },
      {
        citation: "Shaw, P., Stringaris, A., Nigg, J., & Leibenluft, E. (2014). Emotion dysregulation in attention deficit hyperactivity disorder. American Journal of Psychiatry, 171(3), 276–293.",
        url: "https://doi.org/10.1176/appi.ajp.2013.13070966",
      },
      {
        citation: "Beaton, D. M., Sirois, F., & Milne, E. (2022). Experiences of criticism in adults with ADHD: A qualitative study. PLOS ONE, 17(2), e0263366.",
        url: "https://doi.org/10.1371/journal.pone.0263366",
      },
      {
        citation: "Tran, M. H., Wiklund, J., Antshel, K., Jhawar, N., & Montgomery, C. (2025). Entrepreneurship and ADHD: A meta-analytical assessment of the state-of-the-art and suggestions for the future. Entrepreneurship Theory and Practice, 50(3), 789–829.",
        url: "https://doi.org/10.1177/10422587251392498",
      },
      {
        citation: "Baggio, S., Fructuoso, A., Guimaraes, M., Fois, E., Golay, D., Heller, P., Perroud, N., Aubry, C., Young, S., Delessert, D., Gétaz, L., Tran, N. T., & Wolff, H. (2018). Prevalence of attention deficit hyperactivity disorder in detention settings: A systematic review and meta-analysis. Frontiers in Psychiatry, 9, 331. (About 26% of incarcerated adults; the authors describe this as a five-fold increase.)",
        url: "https://doi.org/10.3389/fpsyt.2018.00331",
      },
      {
        citation: "Song, P., Zha, M., Yang, Q., Zhang, Y., Li, X., & Rudan, I. (2021). The prevalence of adult attention-deficit hyperactivity disorder: A global systematic review and meta-analysis. Journal of Global Health, 11, 04009. (About 2.6% of adults have persistent ADHD; about 6.8% have symptomatic ADHD.)",
        url: "https://doi.org/10.7189/jogh.11.04009",
      },
      {
        citation: "Cortese, S., Adamo, N., Del Giovane, C., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: A systematic review and network meta-analysis. The Lancet Psychiatry, 5(9), 727–738.",
        url: "https://doi.org/10.1016/S2215-0366(18)30269-4",
      },
      {
        citation: "Lichtenstein, P., Halldner, L., Zetterqvist, J., Sjölander, A., Serlachius, E., Fazel, S., Långström, N., & Larsson, H. (2012). Medication for attention deficit–hyperactivity disorder and criminality. New England Journal of Medicine, 367(21), 2006–2014.",
        url: "https://doi.org/10.1056/NEJMoa1203241",
      },
      {
        citation: "López-Pinar, C., Martínez-Sanchís, S., Carbonell-Vayá, E., Fenollar-Cortés, J., & Sánchez-Meca, J. (2018). Long-term efficacy of psychosocial treatments for adults with attention-deficit/hyperactivity disorder: A meta-analytic review. Frontiers in Psychology, 9, 638.",
        url: "https://doi.org/10.3389/fpsyg.2018.00638",
      },
      {
        citation: "Safren, S. A., Sprich, S., Mimiaga, M. J., Surman, C., Knouse, L., Groves, M., & Otto, M. W. (2010). Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms: A randomized controlled trial. JAMA, 304(8), 875–880.",
        url: "https://doi.org/10.1001/jama.2010.1192",
      },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);
