import express from "express";
import pg from "pg";
import bcrypt from "bcrypt"
import session from "express-session";
import env from "dotenv"

const app = express();
const port = 3000;
const salt = 10;
env.config()
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    // cookie: {
    //     maxAge: 1000 * 60 * 60
    // }
}))

const db = new  pg.Client({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT
})

db.connect();

// bcrypt.hash('hello', salt, (err, hash) => {
//     console.log(hash);
// });
// bcrypt.compare('hell', '$2b$10$dfIPMDWCXU.OJSSgBmf4yuCp.hpusH3tInehlcbrqnG34VaQhvtYW', (err, result) => {
//     console.log(result);
// })

app.set("view engine", "ejs");
// app.set("views", "./views");

const originalPosts = [
    {
        id: 23,
        title: "Nobody Is Coming to Save You, and That's Actually Good News",
        category: "inspirational",
        date: "2026-08-14",
        content: `There is a moment in everyone's life when they finally realize that nobody is coming to rescue them. It might happen after a failed business, a disappointing relationship, a lost opportunity, or simply another year spent waiting for life to become better. At first, the realization hurts. You begin to wonder why nobody noticed your struggles or why the people you expected to help you never showed up.

        But something interesting happens when you stop waiting for someone else to change your circumstances: you begin to discover your own strength.

        For years, many people postpone their dreams because they are waiting for the perfect support system. They want someone to encourage them, someone to invest in their ideas, or someone to tell them that they are good enough. While support is valuable, depending entirely on it can become a comfortable excuse for doing nothing.

        Think about the things you have always wanted to accomplish. Maybe you want to learn a skill, start a business, return to school, build a healthier lifestyle, or become financially independent. How many opportunities have you postponed because you were waiting for the right person, the right money, or the right moment?

        Here is the uncomfortable truth: the right moment might never arrive.

        Taking responsibility for your life does not mean pretending that circumstances are easy. Some people genuinely face challenges that make progress difficult. It simply means recognizing the difference between the things you cannot control and the actions you can take today.

        Start small. Read ten pages. Save a little money. Apply for that opportunity. Have the difficult conversation. Spend thirty minutes learning something useful.

        You do not need to transform your entire life overnight. You need to stop abandoning yourself every time progress becomes uncomfortable.

        One day, you might look back and realize that the person you were waiting for was you.

        And perhaps that is the most empowering discovery of all: you are not powerless simply because nobody has arrived to save you.`
    },

    {
        id: 22,
        title: "The Silent Power of Starting Again When Nobody Is Watching",
        category: "inspirational",
        date: "2026-09-03",
        content: `Starting again is rarely as exciting as people make it look. There are no cheering crowds, no dramatic background music, and usually nobody waiting to congratulate you. Sometimes, starting again simply means waking up on a Monday morning and deciding that yesterday's mistakes will not determine tomorrow's decisions.

        Perhaps you once had a business that failed. Maybe you abandoned a personal project, lost an opportunity, or watched someone else achieve something you had been working towards for years. Whatever happened, the temptation to give up can become surprisingly strong.

        One of the biggest challenges of starting again is dealing with the version of yourself that remembers failing. That voice constantly reminds you how much effort you previously invested and how disappointing the result was. It tells you that trying again is pointless because nothing will change.

        But failure does not automatically mean that your effort was wasted.

        Every unsuccessful attempt gives you information. You learn what did not work, what you misunderstood, and where your approach needs improvement. The important thing is to avoid repeating the same mistakes simply because you are eager to prove that you can succeed.

        Starting again also requires patience. You cannot expect a new beginning to produce immediate results. A person rebuilding their finances, career, confidence, or relationships needs time. Progress might initially be so small that nobody notices it.

        That is perfectly fine.

        Some of the most important transformations happen privately. Nobody sees the evenings you spend studying, the unnecessary expenses you avoid, or the difficult habits you gradually replace. They only notice the results when your life finally begins to look different.

        So, if you are rebuilding something right now, resist the pressure to announce every step. You do not need to convince everyone that you are changing.

        Just keep showing up.

        You are allowed to become a beginner again. You are allowed to change direction. You are allowed to make mistakes while learning how to do things differently.

        Your previous chapter may have ended badly, but that does not mean the entire story deserves the same ending.

        Sometimes, the bravest thing you can do is quietly begin again.`
    },

    {
        id: 21,
        title: "Your 20s Are Not a Race: Stop Measuring Your Life Against Everyone Else",
        category: "inspirational",
        date: "2026-07-22",
        content: `You open your phone in the morning and immediately see someone celebrating a new house, another person announcing a promotion, and somebody else sharing pictures from an expensive vacation. Before you finish breakfast, you have already started questioning your own progress.

        Why are they moving so fast? Why am I still figuring things out? Am I falling behind?

        Welcome to one of the biggest emotional traps of modern life: comparing your private struggles with other people's public achievements.

        Your twenties can be particularly confusing because society seems to have created an invisible timetable for success. By a certain age, you are expected to have a stable career, enough money, a beautiful relationship, and a clear understanding of your future.

        But real life rarely follows such a convenient schedule.

        Some people discover their passion early. Others spend years exploring different careers before finding something meaningful. Some become financially successful in their twenties, while others build their strongest foundations in their thirties or forties.

        Neither journey automatically makes someone more valuable.

        Social media makes comparison even worse because you rarely see the complete story. You see the announcement, not the years of preparation. You see the expensive purchase, not the financial decisions behind it. You see the relationship pictures, not the conversations happening privately.

        This does not mean other people's achievements are fake. It simply means you are seeing selected moments rather than their entire lives.

        Instead of asking whether you are doing better than someone else, ask whether you are making progress compared with your previous self.

        Are you developing useful skills? Are you becoming more responsible with money? Are you treating people better? Are you learning from your mistakes? Are you moving towards something that genuinely matters to you?

        These questions provide much better direction.

        You can admire someone else's success without turning it into evidence of your own failure.

        There is no universal deadline for figuring out your life. Your twenties are not an examination where everybody receives the same questions and must submit their answers at the same time.

        Build your life at a pace you can sustain.

        You are not late simply because somebody else arrived earlier.`
    },

    {
        id: 19,
        title: "One Small Decision Can Completely Change the Direction of Your Life",
        category: "inspirational",
        date: "2026-10-01",
        content: `We often imagine life-changing moments as dramatic events. We picture someone winning a competition, receiving a huge investment, meeting an influential person, or discovering an incredible opportunity.

        But sometimes, the decision that changes everything looks incredibly ordinary.

        It might be deciding to wake up thirty minutes earlier. It might be sending an application you almost ignored, attending a meeting you were nervous about, or finally learning a skill you had been postponing for months.

        Small decisions are powerful because they influence what happens next.

        Imagine two people who want to become better at a particular skill. Both have the same resources, similar schedules, and equally strong ambitions. One decides to practice for thirty minutes every evening. The other waits until motivation arrives.

        During the first week, the difference is almost invisible. After a month, one person has accumulated several hours of practice while the other is still planning. After six months, the gap can become significant.

        The lesson is not that every small decision guarantees success. Life is more complicated than that. Opportunities, circumstances, health, and support all matter.

        However, your repeated decisions influence the direction in which you are moving.

        This is why it is important to pay attention to the seemingly insignificant choices you make every day. The extra hour spent scrolling, the unnecessary purchase, the conversation you keep avoiding, or the opportunity you repeatedly postpone can gradually shape your future.

        You do not need a perfect plan before taking action. Sometimes, the next step becomes clearer only after you begin.

        Choose one thing you have been postponing and take a practical step towards it today. Do not worry about completing the entire journey. Focus on moving forward.

        You might not notice a difference tomorrow. You might not even notice one next week.

        But imagine what could happen if you continued making that decision for an entire year.

        Your future is not determined by one magical moment. It is influenced by countless ordinary moments in which you choose what to do next.

        Never underestimate a small decision. It could be the beginning of a life you once thought was impossible.`
    },

    {
        id: 18,
        title: "The Weekend Reset: How to Stop Feeling Like Life Is Constantly Running You",
        category: "lifestyle",
        date: "2026-08-29",
        content: `Have you ever reached Sunday evening and wondered where the entire weekend went? You had plans to clean your room, organize your finances, finish a personal project, exercise, and perhaps spend time with people you care about. Somehow, Monday is approaching, and most of those plans are still waiting.

        The problem might not be that you are lazy. You might simply be living without enough structure.

        A weekend reset is not about turning your Saturday and Sunday into another exhausting workweek. It is about creating a little breathing room so that you can approach the coming week with more control.

        Start with your environment. A messy room can make ordinary activities feel unnecessarily stressful. Spend fifteen minutes putting things back where they belong, washing dishes, and clearing your workspace. You do not need to make everything perfect. You simply need to create an environment that feels easier to live in.

        Next, look at your schedule. Identify the important things you need to accomplish during the coming week. Instead of writing twenty unrealistic tasks, choose three priorities that genuinely matter. This makes planning less intimidating.

        Your finances deserve attention too. Check your recent spending, identify unnecessary purchases, and decide how much you can comfortably save. Even a small amount of financial awareness can prevent unpleasant surprises later.

        Do not forget your physical and mental well-being. Prepare a few simple meals, take a walk, get enough sleep, and spend some time away from your phone. Rest is not a reward you must earn after exhausting yourself.

        Finally, make room for something enjoyable. Watch a movie, visit a friend, read a book, or simply spend an afternoon doing absolutely nothing.

        The goal is not to become a productivity machine. It is to stop allowing every week to arrive as an unexpected emergency.

        A good reset gives you direction without making you feel trapped by a schedule.

        You do not need to have your entire life figured out before Monday morning.

        Sometimes, a cleaner space, a simple plan, and a little extra rest are enough to make the next seven days feel different.`
    },

    {
        id: 17,
        title: "The Expensive Lifestyle Trap: Why Looking Rich Can Keep You Broke",
        category: "lifestyle",
        date: "2026-09-11",
        content: `There is a strange pressure in modern society to look successful even when your finances are struggling. Expensive phones, designer clothing, luxurious restaurants, and impressive vacations have become symbols that people use to communicate how well their lives are going.

        But there is a question worth asking: what if the effort to look wealthy is preventing you from actually becoming financially secure?

        Imagine receiving your salary and immediately thinking about what you can purchase. Perhaps your current phone still works perfectly, but a newer model has been released. Your wardrobe is already full, but another pair of expensive shoes suddenly feels necessary. Your friends suggest an expensive outing, and you agree because you do not want to appear unsuccessful.

        One purchase becomes another, and before long, your money has disappeared.

        The uncomfortable part is that these purchases often provide temporary satisfaction. A new phone feels exciting for a few weeks. New clothes attract attention briefly. Eventually, everything becomes normal, and another purchase starts looking attractive.

        Meanwhile, your savings remain unchanged.

        This does not mean you should never enjoy your money. Buying something beautiful, eating at a nice restaurant, or taking a vacation can be perfectly reasonable. The problem begins when spending becomes a way to prove your worth to other people.

        Financial stability is often less visible than luxury. It can look like having emergency savings, paying bills without panic, avoiding unnecessary debt, and having enough money to handle unexpected situations.

        These achievements might not attract attention on social media, but they can make an enormous difference in your everyday life.

        Try a simple exercise: before purchasing something expensive, ask yourself whether you genuinely need it, whether you can comfortably afford it, and whether you would still want it if nobody else could see it.

        That final question can be surprisingly revealing.

        You do not have to compete with people whose financial circumstances you do not understand. Someone else's spending habits are not instructions for how you should manage your own money.

        Looking successful and building a secure future are two very different projects.

        Choose the one that gives you peace long after the excitement of a purchase disappears.`
    },

    {
        id: 16,
        title: "I Tried Living Without Social Media for Seven Days, and Something Unexpected Happened",
        category: "lifestyle",
        date: "2026-07-16",
        content: `The first thing I noticed was how often my hand reached for my phone without any particular reason. I would finish a task, sit down for a moment, and instinctively look for an app to open. Sometimes, I unlocked my phone before even remembering that I had decided to stay away from social media.

        That was the beginning of a surprisingly uncomfortable seven-day experiment.

        The rules were simple: no scrolling through social feeds, no checking trending videos, and no opening social platforms simply because I was bored. Messages and necessary communication were still allowed.

        The first day was difficult. There were moments when I wondered what people were posting, which videos were trending, and whether I was missing something important. I had underestimated how frequently social media had become part of my daily routine.

        By the third day, something started changing. I noticed that ordinary activities felt less interrupted. I could watch a movie without checking my phone every few minutes. I could eat without feeling the need to scroll. Even short periods of silence became more comfortable.

        The most surprising discovery was how much time I had been losing in small pieces.

        Ten minutes here, fifteen minutes there, and suddenly an hour had disappeared. Individually, these moments seemed insignificant. Together, they could have been used for reading, exercise, learning, or simply resting.

        However, the experiment also taught me something important: social media itself was not necessarily the enemy. It helped me discover information, communicate with people, and enjoy entertaining content.

        The real issue was using it without intention.

        On the seventh day, I returned to my usual apps, but I approached them differently. I began deciding what I wanted to do before opening them. If I wanted to learn something, I searched for it. If I wanted entertainment, I enjoyed it without pretending I was being productive.

        I also started putting my phone away during certain activities.

        Seven days did not magically transform my life, but they revealed a habit I had barely noticed.

        Sometimes, the best way to understand how much something controls your attention is to temporarily remove it.

        You might discover that you were not bored because life was uninteresting. You were simply never giving yourself enough time to experience it.`
    },

    {
        id: 15,
        title: "The Art of Enjoying Your Own Company Without Feeling Lonely",
        category: "lifestyle",
        date: "2026-10-19",
        content: `There is a difference between being alone and feeling lonely, but many people struggle to understand it. We live in a world where social activities are constantly celebrated. People share group pictures, attend parties, travel with friends, and document almost every gathering.

        As a result, spending time alone can sometimes feel like evidence that something is missing from your life.

        But what if learning to enjoy your own company is one of the most valuable skills you could develop?

        Think about the last time you went somewhere alone. Perhaps you visited a restaurant, watched a movie, or took a walk without inviting anyone. Did you feel uncomfortable? Were you worried that people might think you had no friends?

        That discomfort is understandable, especially if you are accustomed to doing everything with other people.

        However, being comfortable alone gives you the freedom to enjoy activities without constantly waiting for someone else's availability.

        You can visit places you have always wanted to explore. You can spend an afternoon reading, experiment with a new recipe, or learn something interesting without worrying about whether someone else finds it entertaining.

        It also creates an opportunity to understand yourself better.

        When there is less external noise, you have more room to recognize your interests, examine your decisions, and think about the kind of life you actually want. You might discover that some of your preferences were influenced by other people's expectations.

        Start with small experiences. Take yourself out for lunch. Go for a walk without headphones. Spend an evening doing something you genuinely enjoy. You do not have to turn every quiet moment into a serious exercise in self-discovery.

        Of course, enjoying solitude does not mean avoiding relationships. Humans need connection, friendship, and emotional support. There is nothing admirable about isolating yourself when you genuinely need companionship.

        The goal is balance.

        You should be able to enjoy a wonderful afternoon with friends and also feel comfortable spending a quiet evening by yourself.

        When you stop treating solitude as a problem that must be fixed, you begin discovering opportunities that were always available to you.

        Your own company does not have to be a last resort. It can become something you genuinely look forward to.`
    },

    {
        id: 14,
        title: "Why Everyone Suddenly Has an Opinion About Everything on the Internet",
        category: "entertainment",
        date: "2026-08-07",
        content: `Open any popular social media platform and you will probably find people arguing about something. A celebrity makes a harmless comment, a musician releases a new song, an actor attends an event, or someone shares an ordinary opinion. Within minutes, thousands of people are discussing, criticizing, defending, and sometimes completely misunderstanding the situation.

        The internet has turned everyday opinions into public entertainment.

        One reason this happens is that social platforms reward attention. Content that generates strong reactions often attracts more comments, shares, and discussions. As a result, people have learned that making a dramatic statement can sometimes generate more attention than offering a thoughtful explanation.

        Another reason is the speed at which information travels. A short video or screenshot can reach millions of people before anyone has properly examined the original context. Someone watches a thirty-second clip and immediately believes they understand an entire situation.

        Then the arguments begin.

        Interestingly, many online disagreements are not really about discovering the truth. They are about defending identities, supporting favorite celebrities, or proving that another person is wrong.

        Consider celebrity fan communities. Two people can enjoy the same music industry while passionately disagreeing about which artist deserves recognition. What begins as harmless competition can quickly become personal.

        Of course, public discussion is not automatically bad. People should be able to criticize public figures, question decisions, and express different perspectives. Entertainment would be incredibly boring if everyone agreed about everything.

        The problem begins when disagreement becomes an excuse for harassment and unnecessary hostility.

        Perhaps the most useful skill for navigating internet culture is learning when not to participate. Not every trending argument deserves your attention. Not every controversial opinion requires a response. Sometimes, scrolling past something is more productive than spending an hour arguing with strangers.

        The internet is full of fascinating conversations, creative communities, and entertaining discussions.

        But it is also a place where outrage can become a hobby.

        The next time you see a viral argument, pause before joining it. Ask yourself whether you are contributing something meaningful or simply becoming another participant in an endless cycle of reactions.

        You might discover that protecting your peace is more entertaining than winning an argument with someone you will never meet.`
    },

    {
        id: 12,
        title: "The Rise of Ordinary People Becoming Internet Celebrities",
        category: "entertainment",
        date: "2026-09-24",
        content: `A few years ago, becoming famous usually required access to television, radio, film studios, or influential entertainment companies. Today, someone can record a thirty-second video in their bedroom and wake up to millions of views.

        The internet has changed the meaning of celebrity.

        Ordinary people are building enormous audiences through comedy, storytelling, gaming, fashion, education, music, and everyday experiences. Some become popular because they have extraordinary talent. Others become famous because they are relatable, entertaining, or simply present at the right moment.

        The interesting thing is that internet fame often begins unexpectedly.

        Someone uploads a funny video without serious expectations. A creator shares a personal experience, and thousands of people recognize themselves in the story. A small business owner records a behind-the-scenes clip, and suddenly customers are arriving from different parts of the world.

        These moments demonstrate how accessible entertainment has become.

        However, becoming popular online is not always as glamorous as it appears. Viral attention can disappear quickly. Creators may feel pressured to produce increasingly dramatic content because their audiences expect constant entertainment. Some struggle to separate their private lives from their public identities.

        There is also the challenge of monetization. Millions of views do not automatically translate into financial stability. Creators need to understand their audience, develop sustainable content strategies, and explore appropriate income opportunities.

        Still, the opportunities are remarkable.

        A talented comedian can reach an international audience without joining a traditional television network. An educator can build a community around a specialized subject. An independent musician can introduce original songs to listeners who might never have discovered them otherwise.

        The most successful creators often understand something important: attention is only the beginning. Building trust, providing value, and developing a recognizable identity are what make an audience worth maintaining.

        Internet fame is no longer reserved for a small group of celebrities.

        But perhaps the more interesting question is not how many people can become famous. It is how many people can use these platforms to create something meaningful.

        The next internet personality you follow might not come from a major entertainment company.

        They might simply be someone who decided to press the record button.`
    },

    {
        id: 13,
        title: "The Movie Twist Nobody Saw Coming: Why We Love Stories That Fool Us",
        category: "entertainment",
        date: "2026-10-05",
        content: `There is a special kind of excitement that comes from watching a movie and suddenly realizing that everything you believed about the story was wrong. A character you trusted turns out to be the villain. An apparently insignificant detail becomes the key to solving the mystery. A scene that seemed ordinary suddenly makes perfect sense.

    That moment is why unexpected plot twists remain one of the most powerful tools in storytelling.

    Human beings naturally search for patterns. When we watch a movie, we collect information, make assumptions, and try to predict what will happen next. We pay attention to dialogue, character behavior, background details, and even the music.

    A clever storyteller understands this habit and uses it to guide our expectations.

    The best twists do not simply introduce random surprises. They reveal information that changes how we understand events that have already happened.

    Consider a mystery in which the main character spends the entire film searching for someone responsible for a terrible crime. Every clue appears to point towards a particular suspect. Then, near the end, the audience discovers that the investigation itself was based on a misunderstanding.

    Suddenly, earlier scenes take on a completely different meaning.

    This is what makes a satisfying twist different from a confusing one. A good reveal surprises the audience while still feeling believable when they think about it afterwards.

    However, plot twists are not the only reason people enjoy unpredictable stories. They also create opportunities for discussion. Friends debate their interpretations, online communities examine hidden clues, and viewers return to rewatch scenes they previously misunderstood.

    Some stories even become more enjoyable the second time because the audience knows what is coming and can recognize the clues.

    Of course, not every movie needs an unexpected ending. Sometimes a familiar story told beautifully is more satisfying than a complicated mystery.

    What matters is emotional investment. We want characters we care about, situations that create tension, and conclusions that feel meaningful.

    So, the next time a movie makes you question everything you have watched, appreciate the storyteller behind the experience.

    They have successfully convinced your brain to follow one path while quietly preparing another.

    And that is a fascinating kind of entertainment.`
    },

    {
        id: 12,
        title: "Why Nostalgia Is Taking Over Entertainment: Are the Best Days Behind Us?",
        category: "entertainment",
        date: "2026-07-31",
        content: `Have you ever heard an old song and suddenly remembered a place, a person, or a period of your life you had not thought about in years? Perhaps it was a cartoon you watched after school, a video game you played with friends, or a television series that made weekends feel special.

        That feeling is nostalgia, and entertainment companies understand its power.

        Across movies, music, television, and gaming, familiar stories and older franchises continue to attract attention. Classic films receive new versions, popular television shows return with additional seasons, and musicians sometimes revisit sounds that defined earlier generations.

        But why are people so attracted to entertainment from the past?

        One explanation is emotional connection. Familiar entertainment can remind us of periods when life felt simpler. A childhood theme song might bring back memories of family gatherings, school holidays, or friendships that gradually changed over time.

        The entertainment itself becomes connected to personal experiences.

        Another reason is familiarity. When people feel overwhelmed by endless new releases, choosing a movie or series they already know can be comforting. There is less uncertainty about whether they will enjoy it.

        For entertainment companies, nostalgia also represents a recognizable brand. A popular franchise already has an audience, established characters, and a history that can generate interest in new releases.

        However, nostalgia has its limitations.

        Sometimes, a remake struggles because audiences compare it too closely with the original. Other times, a franchise continues long after its most interesting ideas have been explored. Repeating familiar characters does not automatically create a compelling story.

        There is also a tendency to remember the past more positively than it actually was. The shows we loved as children may contain flaws that we simply did not notice at the time.

        Still, nostalgia is not necessarily a rejection of modern entertainment. It can be a bridge between generations, allowing parents to introduce children to stories they once enjoyed.

        Perhaps the real attraction is not that entertainment used to be better.

        It is that certain stories become part of our personal history.

        A song can remind us who we were. A movie can bring back a forgotten memory. A fictional character can represent a period of life we will never experience again.

        And sometimes, that emotional connection is more powerful than any special effect.`
    },

    {
        id: 11,
        title: "The People Who Love You Shouldn't Make You Feel Small",
        category: "relationships",
        date: "2026-08-19",
        content: `There is something deeply confusing about being hurt by someone you genuinely care about. You might spend hours wondering whether you misunderstood their words, whether you were too sensitive, or whether you should simply ignore what happened.

        This becomes especially difficult when the person responsible is someone who claims to love you.

        Healthy relationships should make room for disagreements, mistakes, and difficult conversations. Nobody behaves perfectly all the time. However, there is a difference between occasional conflict and a repeated pattern of making someone feel worthless.

        Think about how you feel after spending time with the people closest to you. Do you feel respected? Can you express your opinions without being mocked? Are your achievements celebrated, or are they constantly compared with someone else's success?

        These questions matter.

        Sometimes, unhealthy behavior does not look dramatic. It can appear in small, repeated comments that gradually damage confidence. Someone constantly jokes about your appearance, dismisses your ambitions, or makes you feel guilty whenever you express a need.

        Eventually, you might start changing your behavior simply to avoid upsetting them.

        That is not a healthy foundation for connection.

        Love should not require you to become smaller so another person can feel bigger.

        This does not mean you should expect relationships to be comfortable every second. People who genuinely care about you may challenge your decisions, disagree with your opinions, and tell you things you do not particularly want to hear.

        The difference is respect.

        Someone can disagree with you without humiliating you. They can express disappointment without attacking your character. They can point out a mistake without making you feel incapable of doing anything right.

        If a relationship repeatedly leaves you feeling disrespected, consider having an honest conversation about what needs to change. Pay attention not only to the person's promises but also to their behavior afterwards.

        And remember that boundaries are not punishments. They are ways of communicating what you will and will not accept.

        You deserve relationships in which you can grow, make mistakes, express yourself, and remain confident in your own worth.

        The people who love you do not have to agree with everything you do.

        But they should never need to destroy your confidence to make their point.`
    },

    {
        id: 10,
        title: "When Friendship Becomes One-Sided: Should You Keep Trying?",
        category: "relationships",
        date: "2026-09-07",
        content: `Have you ever looked at your phone and realized that if you stopped sending messages first, certain friendships might disappear completely?

        You are always the person checking in. You remember birthdays, ask how their day went, and make plans to meet. Meanwhile, the other person rarely initiates conversations or seems particularly interested in what is happening in your life.

        At some point, you begin asking yourself whether the friendship means as much to them as it does to you.

        One-sided friendships can be difficult to recognize because people have different communication styles. Some friends are naturally quiet. Others become overwhelmed by work, family responsibilities, or personal challenges. A person who rarely sends messages is not automatically someone who does not care.

        However, consistent patterns deserve attention.

        A friendship should involve some form of mutual effort. It does not need to be perfectly balanced every day, but both people should demonstrate that the connection matters.

        Consider what happens when you need support. Does your friend listen when you are struggling? Do they make time for you when possible? Are they interested in your achievements, even when there is nothing they can gain from celebrating them?

        Also, examine your own expectations. Are you expecting someone to communicate exactly the way you do? Have you clearly expressed that you would appreciate more effort?

        Sometimes, an honest conversation can reveal misunderstandings that have been building for months.

        You could say something simple: I value our friendship, but lately I have felt like I am always the one making an effort. Is everything okay between us?

        Their response may tell you a lot.

        If they acknowledge the situation and genuinely try to improve things, there may be an opportunity to rebuild the connection.

        If they repeatedly dismiss your feelings or only appear when they need something, it might be time to reconsider how much energy you invest.

        Letting a friendship become less central does not mean you hate the person. It simply means you are recognizing that relationships require participation from both sides.

        You can appreciate the memories you shared without forcing the friendship to remain exactly as it was.

        Sometimes, the healthiest decision is to stop chasing a connection and make room for people who are equally happy to have you in their lives.`
    },

    {
        id: 9,
        title: "The Difference Between Someone Who Loves You and Someone Who Loves Having You",
        category: "relationships",
        date: "2026-10-11",
        content: `There is an important difference between being genuinely loved and simply being useful to someone. Unfortunately, the two can look surprisingly similar at the beginning of a relationship.

        Someone may enjoy your company, appreciate your attention, and constantly tell you how important you are. But when your needs become inconvenient, their behavior suddenly changes.

        Perhaps they are affectionate when they need emotional support but unavailable when you are struggling. Maybe they enjoy receiving gifts and favors but become uncomfortable whenever you ask for something in return.

        Over time, you might begin to feel like your value depends on how much you provide.

        This is where the distinction becomes important.

        A person who genuinely cares about you should be interested in your well-being, not just the benefits they receive from your presence.

        They should recognize that you have your own responsibilities, emotions, ambitions, and limitations. They should understand that you cannot always be available, financially helpful, emotionally strong, or endlessly accommodating.

        Healthy love involves consideration.

        It means listening when someone expresses discomfort instead of immediately becoming defensive. It means respecting boundaries even when those boundaries prevent you from getting what you want. It means making an effort to understand another person's experience.

        Of course, nobody can meet every emotional need perfectly. People become tired, misunderstand situations, and sometimes make selfish decisions. A healthy relationship does not require perfection.

        What matters is whether both people are willing to recognize problems and work towards better behavior.

        One useful question is this: if you stopped providing the things this person enjoys receiving from you, would they still show interest in your life?

        You should not deliberately create tests or manipulate someone to discover their intentions. Instead, pay attention to ordinary situations. Notice how they treat you when you are unavailable, when you disagree, or when you need support.

        Do they remain respectful?

        Do they make an effort to understand you?

        Do they see you as a complete person rather than a convenient source of attention, money, or comfort?

        You deserve relationships where your presence is valued even when you have nothing to offer except yourself.

        Being loved should not feel like constantly applying for a position you already occupy.`
    },

    {
        id: 8,
        title: "Why We Sometimes Push Away the People We Secretly Want to Stay",
        category: "relationships",
        date: "2026-07-25",
        content: `Sometimes, the person who wants to be understood the most is also the person who finds it hardest to explain what they are feeling.

        They become quiet when something hurts. They say everything is fine when it clearly is not. They withdraw from conversations, ignore messages, or pretend they do not care about situations that are actually important to them.

        Why does this happen?

        For some people, emotional vulnerability feels uncomfortable. They may have experienced situations where expressing their feelings led to rejection, embarrassment, or disappointment. Over time, they learned to protect themselves by appearing unaffected.

        Unfortunately, that protection can create distance in relationships.

        Imagine someone who feels neglected by their partner. Instead of saying that they need more attention, they become distant and wait to see whether the other person notices. Their partner assumes everything is normal and continues with everyday activities.

        The first person interprets this as proof that they are not important. The second person has no idea that a problem exists.

        Eventually, a small misunderstanding becomes a much bigger conflict.

        This pattern can also appear in friendships. Someone feels left out but refuses to explain why. They stop participating in group conversations and wait for someone to notice their absence.

        Although the desire to be understood is completely human, expecting others to recognize every unspoken emotion is unrealistic.

        People cannot always understand what you have not communicated.

        Learning to express your feelings does not mean sharing every private thought with everyone. It means finding appropriate ways to communicate with people you trust.

        Instead of saying, Nothing is wrong, you might try saying, I have been feeling a little distant lately, and I would like us to talk about it.

        That small change can create room for understanding.

        It is also important to recognize that communication must work both ways. You should be able to express your emotions without being mocked, dismissed, or punished for having them.

        If you find yourself repeatedly withdrawing from people you care about, take a moment to understand what you are protecting yourself from.

        Sometimes, the distance you create to avoid being hurt becomes the very thing that makes connection difficult.

        You do not have to become emotionally fearless overnight.

        But allowing trustworthy people to understand you might be the first step towards the relationships you have always wanted.`
    },

    {
        id: 7,
        title: "Your Phone Knows More About You Than You Think",
        category: "knowledge",
        date: "2026-08-03",
        content: `Imagine discussing a particular product with a friend and then opening your phone to discover an advertisement for something similar. Your first reaction might be that your phone has been listening to your conversation.

        It is an unsettling experience, but the explanation behind personalized advertising is often more complicated than people realize.

        Modern smartphones and online platforms collect different types of information depending on the permissions, settings, and services you use. This can include your browsing activity, approximate location, searches, interactions with advertisements, and information about the apps installed on your device.

        Companies use this information to understand interests and predict what content or products might be relevant to you.

        For example, imagine searching for running shoes several times, watching fitness videos, and visiting sports websites. Advertising systems may interpret these activities as signs that you are interested in fitness products.

        You might then start seeing advertisements for sportswear and exercise equipment.

        This is why advertisements can sometimes feel surprisingly accurate without requiring your phone to secretly record every conversation.

        However, microphone access is a genuine privacy consideration. Some applications request permission to use your microphone for legitimate features such as voice messages, video recording, or calls. You should understand which applications have access and whether they actually need it.

        There are several practical steps you can take to improve your privacy.

        Start by reviewing app permissions in your phone settings. Remove microphone, camera, or location access from applications that do not need those features. Check your advertising preferences and limit unnecessary tracking where available.

        Be careful about suspicious links, unknown applications, and websites requesting personal information without a clear reason.

        You should also remember that deleting an application does not necessarily delete every piece of information previously collected by the company operating it.

        Technology offers enormous convenience, but convenience often involves exchanging information.

        The goal is not to become afraid of every application you use. It is to understand what information you share and make informed decisions about who receives it.

        Your phone is a powerful tool, but it is worth remembering that your personal information has value.

        Knowing how that information is collected is one of the first steps towards protecting it.`
    },

    {
        id: 6,
        title: "The Hidden Science Behind Why You Can't Stop Scrolling",
        category: "knowledge",
        date: "2026-09-16",
        content: `You open a social media application intending to spend five minutes checking updates. Somehow, thirty minutes disappear. You have watched cooking videos, comedy clips, celebrity interviews, motivational speeches, and several videos you cannot even remember.

        Before you know it, you are asking yourself why you are still scrolling.

        The answer has a lot to do with how digital platforms capture human attention.

        One important concept is variable rewards. When you scroll through a feed, you do not know exactly what the next piece of content will contain. It might be extremely interesting, mildly entertaining, or completely irrelevant.

        Because the next item could be something exciting, you keep checking.

        This uncertainty can make scrolling feel surprisingly difficult to stop. You might encounter a fascinating video after several ordinary ones, encouraging you to continue because another interesting discovery could be just one swipe away.

        Personalized recommendations make the experience even more engaging. Platforms analyze interactions such as likes, watch time, shares, and searches to estimate what you might enjoy.

        Over time, the content you see can become increasingly tailored to your interests.

        There is nothing inherently wrong with enjoying entertaining videos. The problem begins when you lose control over how much time you spend consuming them.

        One useful strategy is to create friction between yourself and unnecessary scrolling.

        For example, remove social applications from your home screen, turn off nonessential notifications, or decide that you will only check certain platforms after completing important tasks.

        You can also use app timers, although these work best when you genuinely commit to respecting them.

        Another helpful approach is replacing automatic scrolling with intentional activities. If you want entertainment, choose a movie or a specific video rather than opening a feed without knowing what you are looking for.

        The difference may seem small, but it changes your relationship with technology.

        Instead of allowing an application to decide how long you should stay, you decide when you have had enough.

        Understanding the psychology behind scrolling does not mean every platform is designed to manipulate you in exactly the same way. It simply helps explain why certain digital experiences are so engaging.

        Your attention is valuable.

        The next time you unlock your phone, ask yourself one question: am I opening this application because I want to do something, or because I have developed the habit of opening it whenever there is a quiet moment?

        That small question can change how you use your time.`
    },

    {
        id: 5,
        title: "Artificial Intelligence Is Changing Jobs, but Should You Be Worried?",
        category: "knowledge",
        date: "2026-10-23",
        content: `A few years ago, artificial intelligence felt like something that belonged mainly in science-fiction movies and advanced research laboratories. Today, people use AI tools to write, generate images, analyze information, translate languages, and even assist with software development.

        Naturally, this raises an important question: what happens to human jobs as these technologies become more capable?

        The answer is not as simple as saying that AI will either replace everyone or create endless opportunities.

        Artificial intelligence can automate certain repetitive tasks. A business might use software to organize documents, respond to common customer questions, summarize reports, or process large amounts of information.

        These capabilities can reduce the time required to complete particular activities.

        However, many jobs involve responsibilities that are difficult to reduce to a simple automated process. Human judgment, communication, creativity, accountability, and understanding complicated situations remain important in many professions.

        Consider a web developer. AI tools can generate code, explain programming errors, and suggest possible solutions. But someone still needs to understand the actual requirements, evaluate the generated code, identify security problems, and decide whether the final product solves the user's problem.

        The technology changes how the work is performed, but it does not automatically remove the need for expertise.

        The same principle applies to other industries.

        Rather than treating AI as something that must be feared or blindly trusted, workers can learn how to use it responsibly. Understanding its strengths and limitations may become an increasingly useful professional skill.

        Start by identifying tools relevant to your field. Experiment with them on small tasks, compare their results with your own work, and learn where human judgment is still necessary.

        At the same time, do not abandon foundational knowledge. Someone who understands their profession can usually evaluate AI-generated work more effectively than someone who simply copies whatever a tool produces.

        There are also important concerns about privacy, misinformation, bias, and the impact of automation on workers. These challenges deserve serious attention from businesses, governments, and technology developers.

        The future of work will probably involve a combination of human skills and increasingly capable technologies.

        You do not need to become an AI researcher to participate in that future.

        But learning how these tools work, what they can do, and where they fail could help you remain adaptable in a changing professional environment.

        The biggest advantage might not belong to people who compete against technology.

        It might belong to people who understand how to work alongside it.`
    },

    {
        id: 4,
        title: "Why Your Brain Loves Habits: The Secret to Making Difficult Things Easier",
        category: "knowledge",
        date: "2026-07-12",
        content: `Have you ever noticed that some activities require almost no thought? You brush your teeth, prepare a familiar breakfast, or follow a regular route without consciously planning every movement.

        These behaviors feel automatic because your brain has learned to recognize and repeat familiar patterns.

        Habits are an important part of everyday life because they reduce the amount of decision-making required to complete routine activities. Instead of deciding from scratch every morning whether you should brush your teeth, you simply do it.

        The interesting part is that this process can also help you develop more useful behaviors.

        Suppose you want to start reading regularly. Your initial plan might be to read an entire book every week. Although the ambition sounds impressive, it can become difficult to maintain when work, school, and other responsibilities compete for your attention.

        A smaller approach might work better.

        Start with five pages every evening. Choose a specific time, place your book somewhere visible, and connect reading with an activity you already perform, such as drinking tea before bed.

        Over time, repeating the behavior can make it easier to maintain.

        This is sometimes explained through the habit loop: a cue, a routine, and a reward. The cue reminds you to begin, the routine is the activity itself, and the reward provides a reason to repeat it.

        For example, finishing dinner can become your cue to take a short walk. The walk is the routine, and the feeling of relaxation afterwards becomes part of the reward.

        However, habits do not develop at exactly the same speed for everyone. The complexity of the behavior, your environment, and individual circumstances all influence how easily a routine becomes automatic.

        Another important factor is consistency without perfection.

        Missing one day does not mean you have destroyed your progress. The real challenge is avoiding the mindset that one missed opportunity gives you permission to abandon the entire routine.

        If you forget to exercise on Tuesday, simply return to your plan on Wednesday.

        You can also make positive habits easier by changing your environment. Keep healthy snacks accessible, prepare your exercise clothes in advance, or place your study materials somewhere you can easily reach them.

        Do not rely entirely on motivation. Motivation changes, but a well-designed routine can continue even when you are not particularly excited.

        The next time you want to improve an area of your life, avoid starting with an overwhelming transformation.

        Choose one small behavior, connect it to an existing routine, and repeat it consistently.

        Your brain is constantly learning from what you do.

        Make sure you are teaching it something useful.`
    },
    { 
        id: 3, 
        title: 'I Tried to Impress My Crush, But My Stomach Had Other Plans', 
        content: "There are embarrassing moments, and then there are moments that make you consider changing your name, moving to another country, and pretending you never existed. Unfortunately, I experienced the second one on a beautiful Saturday afternoon.\n\nIt all started when I decided to impress a girl I had been crushing on for months. Let's call her Sarah. She was beautiful, funny, intelligent, and, most importantly, she laughed at my jokes. At least, I thought she did. Looking back, she was probably just being polite.\n\nWe agreed to meet at a fancy restaurant. I arrived thirty minutes early because I wanted to look responsible. I had watched a few YouTube videos on how to behave like a gentleman, so I was fully prepared. I even practiced saying 'Good evening' in front of my mirror.\n\nEverything was going perfectly until the waiter brought the menu. I wanted to order something expensive to make a good impression, but I couldn't pronounce half the things written on it. I eventually pointed at something and confidently said, 'I'll have that one.'\n\nSarah smiled. 'Interesting choice.'\n\nI smiled back, pretending I knew what I had ordered.\n\nTwenty minutes later, the food arrived. It looked like someone had placed three leaves and a small stone on a plate. I stared at it, wondering whether the restaurant had forgotten the actual food.\n\nStill, I maintained my confidence.\n\nThen came the disaster.\n\nHalfway through our conversation, my stomach started making strange noises. At first, I ignored them. Then came another sound, louder than the first. Sarah stopped talking and looked at me.\n\n'Are you okay?' she asked.\n\n'Absolutely,' I replied. 'That's just my stomach appreciating the food.'\n\nShe laughed. I laughed too. Everything seemed fine until my stomach produced a sound so loud that the couple sitting behind us turned around.\n\nI immediately blamed the chair.\n\n'Old furniture,' I whispered.\n\nSarah was now laughing so hard that tears were rolling down her cheeks. And just when I thought things couldn't get worse, my stomach decided to release what sounded like a motorcycle struggling to start.\n\nI wanted the ground to open up and swallow me.\n\nBut surprisingly, Sarah held my hand and said, 'You know what? You're actually funnier than I expected.'\n\nThat evening, we exchanged numbers and agreed to meet again.\n\nSo, what did I learn from this experience?\n\nNever order food you cannot pronounce, never trust your stomach on a first date, and most importantly, if your crush laughs at your embarrassing moments instead of running away, there's hope for you.\n\nWe're still dating today. And yes, she still reminds me about the restaurant incident whenever she wants to win an argument.\n\nI went there hoping to impress her. Instead, my stomach became the main character.", 
        category: 'lifestyle', 
        date: new Date("2026-07-24").toDateString() 
    },
    { 
        id: 2, 
        title: 'The Stranger Who Changed My Life in Just 10 Minutes', 
        content: "I almost ignored him. In fact, I wish I had walked past him without saying a word. But sometimes, the smallest moments in life turn out to be the ones that change everything.\n\nIt was a rainy Tuesday afternoon. I had just left a job interview that hadn't gone particularly well. My confidence was at its lowest, and all I could think about was how far behind I was compared to everyone else. As I waited at a bus stop, an old man sitting beside me suddenly asked, 'Young man, why do you look like you've lost everything?'\n\nI forced a smile and replied, 'Maybe because I haven't found anything worth keeping.'\n\nHe laughed softly. Then he told me something unexpected.\n\n'I spent forty years trying to become successful before I realized I was too busy chasing success to enjoy my life.'\n\nI looked at him, curious. He explained that he had spent most of his youth working endlessly, missing birthdays, ignoring friendships, and postponing happiness until he had enough money. By the time he finally achieved financial comfort, many of the people he wanted to celebrate with were no longer around.\n\nThen he said something I still remember: 'Never make the mistake of treating your life like a waiting room. You don't have to wait until everything is perfect before you start living.'\n\nFor the next ten minutes, we talked about dreams, failures, relationships, and the pressure young people put on themselves. He didn't give me money, offer me a job, or promise that everything would work out. He simply reminded me that failing at something doesn't mean you've failed at life.\n\nWhen my bus arrived, I turned around to thank him. But he was already walking away, disappearing into the crowd.\n\nI never saw him again.\n\nThat evening, I stopped comparing my journey to everyone else's. I started working on my goals again, but this time, I made room for the people and experiences that made life meaningful.\n\nSometimes, the person who gives you the advice you need isn't someone you know. Sometimes, they're just a stranger sitting beside you on a rainy Tuesday.\n\nAnd sometimes, ten minutes are enough to change the way you see the rest of your life.", 
        category: 'inspirational',
        date: new Date("2021-10-07").toDateString()
    },
    { 
        id: 1, 
        title: 'I Found a Phone in a Taxi, and What Happened Next Was Unbelievable', 
        content: "The phone wouldn't stop ringing. I had picked it up from the back seat of a taxi just moments after the driver dropped me off. At first, I thought returning it would be simple. I had no idea that answering one phone call would turn an ordinary evening into something I would never forget.\n\nIt was a Friday evening, and I was heading home after a particularly exhausting day. As I stepped out of the taxi, I noticed a smartphone lying beneath the seat. I quickly picked it up and shouted for the driver, but the car had already disappeared into traffic.\n\nI checked the phone for an emergency contact, but it was locked. Then it started ringing.\n\nThe caller's name appeared on the screen: 'My Little Girl.'\n\nI hesitated before answering.\n\n'Hello?' I said.\n\nA little girl's voice immediately responded, 'Daddy? Where are you? You promised you'd come home early today.'\n\nI froze. I explained that I wasn't her father and that I had found the phone in a taxi. There was silence on the other end before she quietly asked, 'Can you please tell him to come home? It's my birthday, and he's not here yet.'\n\nI didn't know what to say.\n\nA few seconds later, an older woman took the phone. She introduced herself as the girl's grandmother and explained that her son had been rushing home from work when he accidentally left his phone in the taxi. They had been trying to reach him for hours.\n\nI asked for their location and decided to help return the phone. After taking two buses and walking several streets, I finally arrived at their house.\n\nThe little girl opened the door. Her face lit up when she saw the phone, but her excitement quickly turned into disappointment when she realized I wasn't her father.\n\nI handed the phone to her grandmother and prepared to leave.\n\nJust then, headlights appeared outside. A man rushed through the gate, breathing heavily. The little girl screamed, 'Daddy!' and ran straight into his arms.\n\nHe looked at me, confused, and his mother explained everything. He shook my hand repeatedly, thanking me for going out of my way to return his phone.\n\nBefore I left, he said something that stayed with me: 'You didn't just return my phone today. You helped me keep a promise to my daughter.'\n\nOn my way home, I realized something. We often think kindness requires money, grand gestures, or extraordinary sacrifices. But sometimes, all it takes is a little time and the decision not to walk away.\n\nI found a phone in a taxi that evening. But what I really found was a reminder that small acts of kindness can mean everything to someone else.", 
        category: 'inspirational',
        date: new Date("2020-09-10").toDateString()
    }
];
const posts = originalPosts.map((post) => {
    return {
        ...post,
        date: new Date(post.date).toDateString()
    }
})
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

function isAuthenticated(req, res, next) {
    console.log(`Request SESSION: ${req.session}`);
    console.log(`Request SESSION user: ${req.session.user_id}`);
    // req.session.user_id = 26
    if (req.session && req.session.user_id) {
        return next()
    }
    return res.redirect('/signup')
}

app.get('/', isAuthenticated, async (req, res, next) => {
    // console.log(req.session.user_id);
    try {
        const result = await db.query(
        'SELECT username FROM registeruser WHERE user_id = $1',
        [req.session.user_id]
        );
        console.log(result.rows);
        
        const username = result.rows[0]?.username ?? req.session.username;
        return res.render('index.ejs', { username });
    } catch (err) {
        next(err);
    }
});
app.use((err, req, res, next) => {
  console.error('Unhandled route error:', err);
  if (res.headersSent) return next(err);
  return res.status(500).send('Something went wrong');
});

app.get('/signup', (req, res) => {
    // console.log(req.session.user_id);
    res.render('signup.ejs');
})
app.get('/login', (req, res) => {
    res.render('login.ejs');
})

app.post('/login', async(req, res) => {
    const {username, passwords} = req.body;
    // console.log(req.body);
    try {
        const formattedUsername = username.trim().toLowerCase()
        const existingUser = await db.query("SELECT * FROM registeruser WHERE username = $1", [formattedUsername]);
        // console.log(existingUser.rows);
        const userData = existingUser.rows[0]
        if (existingUser.rows.length === 0) {
            res.render('login.ejs', { error: "User Name not found" })
        }
        bcrypt.compare(passwords, userData.passwords, (err, result) => {
            // console.log(`Result: ${result} Entered password: ${passwords} Password in db: ${userData.passwords}`);
            if (result) {
                console.log('login successful');
                // req.session.user_id = userData.user_id;
                return req.session.regenerate((err) => {
                    console.log(`Error Message: ${err}`);
                    if (err) {
                        console.error('Session regenerate error:', err);
                        return res.status(500).redirect('/login');
                    }
                    req.session.user_id = userData.user_id;
                    console.log(req.session.user_id);
                    req.session.save(err => {
                        if (err) {
                            return console.error('Session save error:', err);
                        }
                        return res.redirect('/');
                    });
                });
            }
            res.redirect('/login')
        })
        
    } catch (error) {
        console.error(`Error Message: ${error.code}`)
        res.redirect('/login')
    }
});
app.post('/register', async (req, res) => {
    const {email, username, passwords} = req.body;
    
    
    try {
        const formattedUsername = username.trim().toLowerCase()
        const formattedEmail = email.trim().toLowerCase()
        if (!formattedEmail || !formattedUsername || !passwords) {
            console.log('Enter a value')
            return res.status(400).redirect('/signup')
        }
        
        // Check if user already exist
        const existingUser = await db.query("SELECT user_id FROM registeruser WHERE email = $1 OR username = $2", [formattedEmail, formattedUsername]);
        console.log(existingUser.rows);
        if (existingUser.rows.length > 0) {
            console.log(`User already exist try login or create a new account`);
            return res.redirect('/signup')
        }

        // Insert user data
        bcrypt.hash(passwords, salt, async (err, hash) => {
            const result = await db.query("INSERT INTO registeruser (email, username, passwords) VALUES ($1, $2, $3) RETURNING user_id, email, username", [formattedEmail, formattedUsername, hash]);
            console.log("rowCount:", result.rowCount, "rows:", result.rows);
            console.log(req.session.user_id);
            
            if (result.rowCount === 0) {
                return res.status(500).redirect('/signup');
            }
            return req.session.regenerate((err) => {
                console.log(`Error Message: ${err}`);
                if (err) {
                    console.error('Session regenerate error:', err);
                    return res.status(500).redirect('/login');
                }
                req.session.user_id = result.rows[0].user_id;
                console.log(req.session.user_id);
                req.session.save(err => {
                    if (err) {
                        return console.error('Session save error:', err);
                    }
                    return res.redirect('/');
                });
            });
        })
    } catch (error) {
        console.error("Register error:", error.code, error.message);
        console.log(`Error Message: ${error}`)
        console.log(`Couldn't register user try again`)
        return res.redirect('/signup')
    }
})

app.get('/about', isAuthenticated, (req, res) => {
    res.render('about.ejs')
});

app.get('/feeds', isAuthenticated, (req, res) => {
    res.render('blogs.ejs', { posts: posts });
});

app.get('/feeds/:id', isAuthenticated, (req, res) => {
    const postid = Number(req.params.id);
    const post = posts.find(post => post.id === postid);
    // console.log(post);
    res.render('useridpost.ejs', { post: post});
})

// filtering posts by category
app.get('/filter', isAuthenticated, (req, res) => {
    const category = req.query.category;
    // console.log(req.query.category);
    let filteredPosts = category === 'all' ? posts : posts.filter(post => post.category === category);
    res.render('blogs.ejs', { posts: filteredPosts });
});

app.get('/createpost', isAuthenticated, (req, res) => {
    res.render('createpost.ejs');
});

app.post('/post', isAuthenticated, (req, res) => {
    const { title, content, category } = req.body;
    const newPost = {
        id: posts.length + 1,
        title: title,
        category: category,
        content: content,
        date: new Date().toDateString()
    };
    posts.unshift(newPost);
    // console.log(req.body);
    res.redirect('/feeds');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})