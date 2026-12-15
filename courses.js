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
        file: "certificate.png",
        name: { x: .5, y: .50, size: .070, font: "Caveat", color: "#33261a", maxWidth: .7 },
        course: { x: .5, y: .62, size: .032, font: "IM Fell English", italic: true, color: "#33261a", maxWidth: .7 },
        date: { x: .5, y: .80, size: .024, font: "IM Fell English", color: "#332261a"},
        number: { x: .93, y: .94, size: .016, font: "IM Fell English", color: "#7b6650", align: "right" }
    }
};

window.COURSES = [
    {
        id: "the-art-of-shipping",
        title: "The Art of Shipping",
        blurb: "A first course in spotting sparks, making introductions, and not being a weird bum about it.",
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
    }
];