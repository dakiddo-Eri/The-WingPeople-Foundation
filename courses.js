//This is a file where you throw courses on :3
// - lesson.video : a Youtube video, OR a file path like videos/skibidi.mp4 (or leave "" for none)
// - quiz answer : the NUMBER of the right option, counting from 0 (first option = 0)
// - leson / course "id" must be unique, short, no spaces, Don't change one later or PEOPLE"S SAVED PROGRESS FOR IT RESTARTS!!!!!

window.SITE = {
    tagline: "Learn the gentle art of shipping and keeping your friends' relationships.",
    signatory: "Nguyen Ngo, Director & Founder",
    signature: "The WingPeople"           //Placeholder until i do thingy where they input cool name
};

window.COURSES = [
    {
        id: "shipping-101",
        title: "The Art of Shipping",
        blurb: "A first course in spotting sparks, making introductions, and not being weird about it.",
        passmark: 70,
        lessons: [
            {
                id: "welcome",
                title: "Welcome, Dear Wingperson",
                video: "",
                text:`
                <p>Every great relationship has a quiet friend behind it. This course will teach you to be that friend. That friend that pushes for it, that friend that thrives and sacrafices themselves for it!!!</p>
                <h3>What will you learn</h3>
                <ul><li>How to notice a spark<<li><li>How to introduce two people gracefully and comfortably</li><li>When to step back</li></ul>
                `
            },
            {
                id: "the-gentle-introduction",
                title: "The Gentle Introduction",
                video: "",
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
                text:`
                <p>When should you step back, and why?</p>
                <p style="white-space: pre-wrap;"><em>Obviously, first off, do NOT ship someone at ALL cost if they're already in a relationship, doing so is in violation of 'The WingPeople Code of Conduct'. You might think this is obvious, but so many people do this and this is how a civil war starts where everybody is taken down and no one benefits. 
                
                If either of the people look like they are being pressured or it is too akward after too many failed attempts, abandon the cause. Relationships should be a normal and natural process, not a pressure from people. As a reminder, your job as a 'WingPerson' is to help them group together more, not force relationships so you can get more stats.
                
                If you start to notice too many people getting wrapped into this, where people argue against and for th is, is when you might consider it is time to stop. If a civil war breaks out between your friend groups, it is no use and will only get you tot he point of destroying each other to ashes on the ground. You don't need all that just for 2 people that don't seem right. yea...</em></p>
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
                options: ["True", "False"],
                answer: 0
            }
        ]
    }
];