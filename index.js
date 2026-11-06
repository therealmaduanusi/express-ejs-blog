import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
// app.set("views", "./views");

const posts = [
    { 
        id: 3, 
        title: 'I Tried to Impress My Crush, But My Stomach Had Other Plans', 
        content: "There are embarrassing moments, and then there are moments that make you consider changing your name, moving to another country, and pretending you never existed. Unfortunately, I experienced the second one on a beautiful Saturday afternoon.\n\nIt all started when I decided to impress a girl I had been crushing on for months. Let's call her Sarah. She was beautiful, funny, intelligent, and, most importantly, she laughed at my jokes. At least, I thought she did. Looking back, she was probably just being polite.\n\nWe agreed to meet at a fancy restaurant. I arrived thirty minutes early because I wanted to look responsible. I had watched a few YouTube videos on how to behave like a gentleman, so I was fully prepared. I even practiced saying 'Good evening' in front of my mirror.\n\nEverything was going perfectly until the waiter brought the menu. I wanted to order something expensive to make a good impression, but I couldn't pronounce half the things written on it. I eventually pointed at something and confidently said, 'I'll have that one.'\n\nSarah smiled. 'Interesting choice.'\n\nI smiled back, pretending I knew what I had ordered.\n\nTwenty minutes later, the food arrived. It looked like someone had placed three leaves and a small stone on a plate. I stared at it, wondering whether the restaurant had forgotten the actual food.\n\nStill, I maintained my confidence.\n\nThen came the disaster.\n\nHalfway through our conversation, my stomach started making strange noises. At first, I ignored them. Then came another sound, louder than the first. Sarah stopped talking and looked at me.\n\n'Are you okay?' she asked.\n\n'Absolutely,' I replied. 'That's just my stomach appreciating the food.'\n\nShe laughed. I laughed too. Everything seemed fine until my stomach produced a sound so loud that the couple sitting behind us turned around.\n\nI immediately blamed the chair.\n\n'Old furniture,' I whispered.\n\nSarah was now laughing so hard that tears were rolling down her cheeks. And just when I thought things couldn't get worse, my stomach decided to release what sounded like a motorcycle struggling to start.\n\nI wanted the ground to open up and swallow me.\n\nBut surprisingly, Sarah held my hand and said, 'You know what? You're actually funnier than I expected.'\n\nThat evening, we exchanged numbers and agreed to meet again.\n\nSo, what did I learn from this experience?\n\nNever order food you cannot pronounce, never trust your stomach on a first date, and most importantly, if your crush laughs at your embarrassing moments instead of running away, there's hope for you.\n\nWe're still dating today. And yes, she still reminds me about the restaurant incident whenever she wants to win an argument.\n\nI went there hoping to impress her. Instead, my stomach became the main character.", 
        userId: 'user3',
        category: 'life', 
        date: new Date("2026-07-24").toDateString() 
    },
    { 
        id: 2, 
        title: 'The Stranger Who Changed My Life in Just 10 Minutes', 
        content: "I almost ignored him. In fact, I wish I had walked past him without saying a word. But sometimes, the smallest moments in life turn out to be the ones that change everything.\n\nIt was a rainy Tuesday afternoon. I had just left a job interview that hadn't gone particularly well. My confidence was at its lowest, and all I could think about was how far behind I was compared to everyone else. As I waited at a bus stop, an old man sitting beside me suddenly asked, 'Young man, why do you look like you've lost everything?'\n\nI forced a smile and replied, 'Maybe because I haven't found anything worth keeping.'\n\nHe laughed softly. Then he told me something unexpected.\n\n'I spent forty years trying to become successful before I realized I was too busy chasing success to enjoy my life.'\n\nI looked at him, curious. He explained that he had spent most of his youth working endlessly, missing birthdays, ignoring friendships, and postponing happiness until he had enough money. By the time he finally achieved financial comfort, many of the people he wanted to celebrate with were no longer around.\n\nThen he said something I still remember: 'Never make the mistake of treating your life like a waiting room. You don't have to wait until everything is perfect before you start living.'\n\nFor the next ten minutes, we talked about dreams, failures, relationships, and the pressure young people put on themselves. He didn't give me money, offer me a job, or promise that everything would work out. He simply reminded me that failing at something doesn't mean you've failed at life.\n\nWhen my bus arrived, I turned around to thank him. But he was already walking away, disappearing into the crowd.\n\nI never saw him again.\n\nThat evening, I stopped comparing my journey to everyone else's. I started working on my goals again, but this time, I made room for the people and experiences that made life meaningful.\n\nSometimes, the person who gives you the advice you need isn't someone you know. Sometimes, they're just a stranger sitting beside you on a rainy Tuesday.\n\nAnd sometimes, ten minutes are enough to change the way you see the rest of your life.", 
        userId: 'user2',
        category: 'inspirational',
        date: new Date("2021-10-07").toDateString()
    },
    { id: 1, 
        title: 'I Found a Phone in a Taxi, and What Happened Next Was Unbelievable', 
        content: "The phone wouldn't stop ringing. I had picked it up from the back seat of a taxi just moments after the driver dropped me off. At first, I thought returning it would be simple. I had no idea that answering one phone call would turn an ordinary evening into something I would never forget.\n\nIt was a Friday evening, and I was heading home after a particularly exhausting day. As I stepped out of the taxi, I noticed a smartphone lying beneath the seat. I quickly picked it up and shouted for the driver, but the car had already disappeared into traffic.\n\nI checked the phone for an emergency contact, but it was locked. Then it started ringing.\n\nThe caller's name appeared on the screen: 'My Little Girl.'\n\nI hesitated before answering.\n\n'Hello?' I said.\n\nA little girl's voice immediately responded, 'Daddy? Where are you? You promised you'd come home early today.'\n\nI froze. I explained that I wasn't her father and that I had found the phone in a taxi. There was silence on the other end before she quietly asked, 'Can you please tell him to come home? It's my birthday, and he's not here yet.'\n\nI didn't know what to say.\n\nA few seconds later, an older woman took the phone. She introduced herself as the girl's grandmother and explained that her son had been rushing home from work when he accidentally left his phone in the taxi. They had been trying to reach him for hours.\n\nI asked for their location and decided to help return the phone. After taking two buses and walking several streets, I finally arrived at their house.\n\nThe little girl opened the door. Her face lit up when she saw the phone, but her excitement quickly turned into disappointment when she realized I wasn't her father.\n\nI handed the phone to her grandmother and prepared to leave.\n\nJust then, headlights appeared outside. A man rushed through the gate, breathing heavily. The little girl screamed, 'Daddy!' and ran straight into his arms.\n\nHe looked at me, confused, and his mother explained everything. He shook my hand repeatedly, thanking me for going out of my way to return his phone.\n\nBefore I left, he said something that stayed with me: 'You didn't just return my phone today. You helped me keep a promise to my daughter.'\n\nOn my way home, I realized something. We often think kindness requires money, grand gestures, or extraordinary sacrifices. But sometimes, all it takes is a little time and the decision not to walk away.\n\nI found a phone in a taxi that evening. But what I really found was a reminder that small acts of kindness can mean everything to someone else.", 
        userId: 'user1',
        category: 'life',
        date: new Date("2020-09-10").toDateString()
    }
];
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index.ejs');
});

app.get('/about', (req, res) => {
    res.render('about.ejs')
});

app.get('/feeds', (req, res) => {
    res.render('blogs.ejs', { posts: posts });
});

app.get('/feeds/:id', (req, res) => {
    const postid = Number(req.params.id);
    const post = posts.find(post => post.id === postid);
    // console.log(post);
    res.render('useridpost.ejs', { post: post});
})

// filtering posts by category
app.get('/filter', (req, res) => {
    const category = req.query.category;
    // console.log(req.query.category);
    let filteredPosts = category === 'all' ? posts : posts.filter(post => post.category === category);
    res.render('blogs.ejs', { posts: filteredPosts });
});

app.get('/createpost', (req, res) => {
    res.render('createpost.ejs');
});

app.post('/post', (req, res) => {
    const { title, content } = req.body;
    const newPost = {
        id: posts.length + 1,
        title: title,
        content: content,
        date: new Date().toDateString()
    };
    posts.unshift(newPost);
    console.log(req.body);
    res.redirect('/feeds');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})