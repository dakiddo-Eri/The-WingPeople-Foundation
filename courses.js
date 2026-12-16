//This is a file where you throw courses on :3
// - lesson.video : a Youtube video, OR a file path like videos/skibidi.mp4 (or leave "" for none)
// - quiz answer : the NUMBER of the right option, counting from 0 (first option = 0)
// - leson / course "id" must be unique, short, no spaces, Don't change one later or PEOPLE"S SAVED PROGRESS FOR IT RESTARTS!!!!!

window.SITE = {
    tagline: "Learn the gentle art of shipping and keeping your friends' relationships.",
    signatory: "Nguyen Ngo, Director & Founder",
    signature: "The WingPeople",
    defaultMinSeconds: 20,
    retryMinutes: 10,
    license: {
        file: "certificate.png", //certif image yaya
        back: "certificate-back.png",
        photo: { x: .7314, y: .5235, r: .2043},
        name: { x: .080, y: .358, size: .034, weight: 600, color: "#0b1f4d", maxWidth: .358, base: "middle" },
        id: { x: .242, y: .745, size: .021, color: "#ffffff", spacing: .002, maxWidth: .30 },
        cls: { x: .213, y: .8185, size: .033, color: "#ffffff", maxWidth: .38},
        date: { x: .370, y: .901, size: .046, color: "#ffffff", maxWidth: .33}
    },
};

window.COURSES = [
    {
        id: "the-art-of-shipping",
        title: "The Art of Shipping",
        blurb: "A first course in spotting sparks, making introductions, and not being a weird bum about it. Complete this for a Class D license",
        licenseClass: "D",
        passMark: 70,
        lessons: [
            {
                id: "welcome",
                title: "Welcome, Dear Wingperson",
                video: "",
                text:`
                <p>Every great relationship has a quiet friend behind it. This course will teach you to be that friend. That friend that pushes for it, that friend that thrives and sacrafices themselves for it!!!</p>
                <h3>What will you learn</h3>
                <ul><li>How to notice a spark</li><li>How to introduce two people gracefully and comfortably</li><li>When to step back</li></ul>
                `
            },
            {
                id: "the-gentle-introduction",
                title: "The Gentle Introduction",
                video: "",
                minSeconds: 60,
                text:`
                <p>An introduction should feel like an accident to everyone except you.</p>
                <p style="white-space: pre-wrap;"><em>You shouldn't just come out of nowhere decending from the sky and straight out tell them they should date each other, then be pushy about it. You should instead make casual plans to grab coffe or run an errand with Friend A, and separately invite Friend B to meet you right around the time you'll be wrapping up. When Friend B arrives, introduce them briefly ("Oh hey, this is [Friend A], we were just grabing 'xyz', [Friend A], this is [Friend B]") and let the conversation flow naturally.
                
                You can also host or join something casual, like a game night or the entire friend group going into a restaurant / food place, where people naturally drift in and out. Mention to each friend separately that you're giong and that they should come. You also should make sure that you aren't making a big deal out of it to keep suspicion out. Then at the location, let them cook together and you can TEMPORAILY third wheel :(
                
                Another way to approach this is the 'Shared-Interest Hook' bring up a topic, hobby, or niche interest that you know they both love while you're already hanving out with one of them, or use a social post / group chat as a bridge. If they end up at the same event / spot because of that shared interest, the introduction happens naturally.</em></p>
                `
            },
            {
                id: "step-back",
                title: "When to Step Back",
                video: "",
                minSeconds: 60,
                text:`
                <p>When should you step back, and why?</p>
                <p style="white-space: pre-wrap;"><em>Obviously, first off, do NOT ship someone at ALL cost if they're already in a relationship, doing so is in violation of 'The WingPeople Code of Conduct'. You might think this is obvious, but so many people do this and this is how a civil war starts where everybody is taken down and no one benefits. 
                
                If either of the people look like they are being pressured or it is too akward after too many failed attempts, abandon the cause. Relationships should be a normal and natural process, not a pressure from people. As a reminder, your job as a 'WingPerson' is to help them group together more, not force relationships so you can get more stats.
                
                If you start to notice too many people getting wrapped into this, where people argue against and for this, is when you might consider it is time to stop. If a civil war breaks out between your friend groups, it is no use and will only get you to the point of destroying each other to ashes on the ground. You don't need all that just for 2 people that don't seem right together. yea...
                
                Remember, the 2 people are the central and most affected here, they have the right to cancel this all off if they want to, this is also part of 'The WingPeople Code of Conduct'.</em></p>
                `
            },
            {
                id: "see-the-spark",
                title: "How to See the Spark",
                video: "",
                minSeconds: 60,
                text:`
                <p>How you can spot the spark in 2 individuals</p>
                <p style="white-space: pre-wrap;"><em>Okay, so, if you see 2 people hanging out a lot or eyeing the 2 a lot, this might be a sign that they like each other. Now how do you handle this? Well, in the above modules, you learned how to ship someone, so use those methods(or use your own that works, that doesn't break the 'WingPeople Code of Conduct').
                
                If one of the others bring up small details the other person mentioned like 6 months ago, they either have photographic memory or they like that person because they remember their small lil details. NOT including big details like getting jumped by a dog. Something small like what they like or something that was supposed to be a casual question. 
                
                Look like they are giving eye contact for far too long? Yep, they probably have potential together(notice how i say probably). Without realizing it, they might also match eacth other's posture, gestures or energy level. Also, if one of them is dead tired at the start of the day, but when they meet up and they become happy, :), then they are probably boosting each others energy levels. ALSO, if they frikin linger arround together, that is definetly one of the signs.
                
                During a conversation, one or both of th em casually asks you / your friend about the other person when the conversation you are currently having with them has no connection to the other person, then yesh, thats also a sign.

                Don't just act based off 1 sign, look for many signs until you are absolutely sure they are the perfect match, as a reminder from the previous module, stepping back, you should step back when everything seems too much.
                
                Now, you know the basics of shipping people, when to step back, and how you see that beautiful spark, you will now take a test. The next course is about using more advanced methods.</em></p>
                `
            }
        ],
        quiz: [
            {
                q: "When two friends seem to like each other, you should first...",
                options: ["Announce it to the whole group", "Create a low-presure chance for them to talk", "Wait for a miracle", "Let them cook without intervention"],
                answer: 1,
                why: "Low pressure lets the spark breathe."
            },
            {
                q: "A good wingperson knows when to step back.",
                options: ["True", "False", "Maybe"],
                answer: 0,
                why: "Pushing too hard can instead start a civil war."
            },
            {
                q: "Two friends are having a little chat, one friend brings up your other friend who you suspect they like, should you start the shipping proccess?",
                options: ["True", "False", "Maybe"],
                answer: 2,
                why: "This is one of the signs, but you shouldn't let 1 sign start hte process, look for MANY signs until you are absoulutely sure they are the perfect matches together."
            },
            {
                q: "Your ex somehow gets 240 students to rebel against the leadership team, resulting in a full takeover of the school's political power. They then turn against you and demand that the 2 couples you just shipped be seperated because of toxity.",
                options: ["Also aquire more troops for your cause", "Let the 2 couples think for themselves", "Accept the demand to preserve the school"],
                answer: 1,
                why: "The 2 couples are the most affected and central of it all here. They should decide what's next. You will learn about preventing civil wars in schools and fighting against it if it is inevitable."
            }
        ]
    },
    {
        id: "advanced-shipping",
        title: "Advanced Shipping",
        blurb: "The advanced methods of shipping. Complete this for a Class C license.",
        requires: "the-art-of-shipping",
        licenseClass: "C",
        passMark: 80,
        lessons: [
            {
                id: "as-intro",
                title: "Introduction",
                video: "",
                minSeconds: 20,
                text:`
                <p style="white-space: pre-wrap;"><em>In this course, you will learn more advanced shipping methods. After completing this course, you will be ranked up to a Class C license after review. This course will have many more lessons and a more enduring test.</em></p>
                `
            },
            {
                id: "strategic-absence",
                title: "Stratetic Absense",
                video: "",
                minSeconds: 67,
                text:`
                <p style="white-space: pre-wrap;"><em>'Stratetic Absence' is the art of creating an unplanned-feeling window so the 2 people can have 1 on 1 time, right after you've helped them find a comfortable conversational point. It works because even close friends tend to hold back, or make the person perform slugishly if someone is watching them, especially if the person is a known WingPerson, which we also get into this course about secricy. 
                
                Timing the exit, your golden rule, never leave during an awkward silence or after you say something corny like "You two talk!". that puts them on the spot and delivers a blow on your chance of successfully shipping them. You should instead stay in the conversation just long enough to bring up a topic they both care about or get them laughing together. The second they start talking directly to each othr without looking at you for validation, thats your cue to step away and go do whatever you want to do. 
                
                Your exit needs to feel completely routine so neither of them feels abandoned or set up. If you can't find a good timed exit with too much time passing, instead, make something up to go away. For example, "I'm going to grab a drink / water, do either of you want anything?" is a good way to stall and hang out at the stand / where ever you buy it for 10-ish minutes.
                Another example is that you can spot someone else you know across the room / area or wtv and say "Hold that thought!", and run away to whoever that is before they leave and don't comeback again. Yup, methods...
                
                Rejoining casually is a lot of hard stuff, if they are really deep in their conversation, let them be and just, leave their drinks or somthing and dissapear. If the energy feels warm or relax is also a sign that you shouldn't join back in. For this method, you would most likely NOT join back in, but if you decide to do join back in, you should try and do it without killing the mood or something like that. To join back in casually, don't interrupt or ask, "What did I miss?", that is insta kaboom. If you feel the need to still listen in to their conversations if you're nosy, then do it in an ethical way, yea.
                
                Some mistakes that can give it away is leaving too abruptly, like jumping up mid-scentence or making eye contact with one of them as you walk away, this signals that you're trying to play matchmaker. If they catch you, its okay, just teleport away :).</em></p>
                `
            },
            {
                id: "controlled-scarcity",
                title: "Controlled Scarcity",
                video: "",
                minSeconds: "60",
                text:`
                <p style="white-space: pre-wrap;"><em> placeholderplaceholder </em></p>
                `
            },
        ]
    }
];