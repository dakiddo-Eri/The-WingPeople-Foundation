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
    conduct: {
        title: "The WingPeople Code of Conduct",
        intro: "The prommises every licensed WingPerson keeps. or should be...",
        rules: [
            { title: "Nobody gets pushed", text: `<p>You should be helping push the natural process of them falling for each other, not pushing them into each other making them very uncomfortable, which is not very cool.</p>` },
            { title: "Everyone involved has a want in it", text: `<p>Everyone involved in this, especially the 2 people you're shipping, has a say in this, you should be using your common sense to consider every piece they say.</p>`},
            { title: "Keep it age wise close", text: `<p>Obviously, NEVER EVER ship an ADULT with a MINOR, that is very bad misconduct and you will definetly lose respect.</p>`},
            { title: "What's told to you stays with you", text: `<p>If someone tells your a secret, obviously keep it, don't go arround sharing it unless the person who told you the secret said it is ok to do so.</p>`},
            { title: "Be honest, be kind", text: `<p>Don't lie your way through to ship people, that is a very bad method and can backfire very horribly.</p>`},
            { title: "No abuse of your license", text: `<p>Do not abuse your license, you are officialy reconized as a member of The WingPeople Foundation, show people that you are part of a good foundation, not a dirty rag.</p>`},
            { title: "Follow your regional officer", text: `<p>Most regions has an officer, if not, your nearby one (im talking about US, and currently of this making, it assumes so, cuz yea idk i have plans). Follow their orders, but still use your common sense to know what is right and what is wrong.</p>`},
            { title: "Use common sense, always", text: `<p>Use your common sense, you've probably heard this a lot in the courses, the core of the art of shipping is your common sense, you should know when and what to do based on the situation (jk, but you should know what is right and wrong).</p>`},
            { title: "Be the one that put it together, not the one that shot it apart", text: "<p>DO NOT split people because you want to and they like each other (unless its a forced, thats a whole different thing), be the one that brings people together, be the one that is cool and try your best.</p>"},
            { title: "Any violations of these rules will result in review of your license and possible revoke. Any serious offenses, like shipping an adult with a minor, will result in a permanent ban and distinigrationn off our records."}
        ],
        closing: ""
    }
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
                minSeconds: 10,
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
                
                Rejoining casually is a lot of hard stuff, if they are really deep in their conversation, let them be and just leave their drinks or somthing and dissapear. If the energy feels warm or relax is also a sign that you shouldn't join back in. For this method, you would most likely NOT join back in, but if you decide to do join back in, you should try and do it without killing the mood or something like that. To join back in casually, don't interrupt or ask, "What did I miss?", that is insta kaboom. If you feel the need to still listen in to their conversations if you're nosy, then do it in an ethical way, yea.
                
                Some mistakes that can give it away is leaving too abruptly, like jumping up mid-scentence or making eye contact with one of them as you walk away, this signals that you're trying to play matchmaker. If they catch you, its okay, just teleport away :).</em></p>
                `
            },
            {
                id: "controlled-scarcity",
                title: "Controlled Scarcity",
                video: "",
                minSeconds: 60,
                text:`
                <p style="white-space: pre-wrap;"><em>Controlled Scarcity is a practice of intentionally spacing out how often you bring your 2 people together, rather than inviting them to every single group hangout back-to-back. It prevents them from relying on the group hang out routine, and instead pushes them to invite each other on their own. 
                
                For example, if you always organize the hangouts, neither person ever feels the urgency to ask the other out, they assume they'll just see each other at your next event. This is also a good opportunity for you to see if they really like each other. If one of them shows up but the other doesn't, and they get bored or aren't very active in normal circumstances without the other person, then you can MAYBE conclude that that one likes the other one. A brief gap after a really fun interaction also lets the good impression sink in instead of diluting it with constant, low-stakes group time.
                
                Anyways, how do you do it? Well, first, you gotta build a strong baseline, make sure they already had at least one or two very super cool and fun plus memorable interactions so there are positive momentum to miss. Plan a casual hangout (with ze group), like watching a game, grabbing lunch, or doing random stuff together idk man 😭, do whatever your group does. Also, naturally only invite one of them, don't hide it, just keep it normal one-on-one or different friend group hangout.
                
                Watch for the check-in question, if they person you're hanging out with randomly asks, "Hey, how's Bobby Chen doing?" or "Are they coming later?". Right then and there, you'll know that Bobby (or whoever yo other friend is) is on your friend's mind. At this question, you'll want to respond lightly, like saying, "They couldn't make it today, they're at the skibidi toilet concert, you should shoot them a text, trust." 
                
                Here are some mistakes you should avoid, making it feel like exclusion, NEVER and ABSOLUTLEY NEVER, should you leave any of those 2 out of a major event where everyone else in the circle is invited, like going out to Disneyland or a concert or smthing like that. Waiting too long, keep the gap short, a week or two is plenty, waiting months lets the spark die and ya, you fail your mission and we all cry. Playing games or lying, keep your plans genuine, you are simply letting natural life in rhythms create space, not inventing fake drama where you start a civil war.</em></p>
                `
            },
            {
                id: "civilwar-prevention-basics",
                title: "Basics of Preventing a Civil War",
                video: "",
                minSeconds: 70,
                text: `
                 <p style="white-space: pre-wrap;"><em>Preventing a full out civil war... that is a whole subject, a whole genre one has to get into to have the full abilities to be able to prevent your friend groups from turning into oblivion, much worse, school-wide involvement to this civil war. You may think that a civil war will get some drama up and some action, but this is a much more action than drama. This can quickly escalate into a very serious problem which will require more allocation of WingPeople onto your area.
                 
                 A "school civil war" over just attempting to ship 2 people usually starts when it starts escalting into public drama, competing teams, or people feeling like th eir privacy is being treated like a spectator sport (most likely the last one).
                 One example is when 22 friend grouops start rooting for different parings (e.g., Friend A with Person B vs. Person C) and turn it into tug-of-war (this one is kinda outdated, pple have better common sense these days). Another example is screenshots of DMs, very interesting teasing, or making stupid edits, making those 2 feel cornered which is litterally your job to protect the 2 couples (from public n stuff using yo common sense, not physically of course, act on your own thing not this random text plss :3).  
                 
                 How do you prevent these shenagans? Never put a ship in a big group chat, class story, or public post. keep matchmaking strictly low profile and offline-ish. You should also AT ALL COST, DO NOT send a screenshot of a DM without the person's permissions, doing so is in violation of 'The WingPeople Code of Conduct', doing so is a very invasion of privacy and will result in an instant revoke of license and perma-ban. Check in the people getting involved (the 2 pple ur shipping), If tings start feeling tense or akward between the 2 friends, well yea, abandon ship! Again, the 2 people are the ones most affected here, they should have the most say in this.
                 
                 Lets say a civil war does break out, now what? If drama breaks out over shipping or similiar, your immediate move is to abandon ship and pull the plug on shipping those 2 and apologize directly to the 2 people involved, if your meddling put them in an akward spot. Immediate damage control, own your part with the 2 people involved, apologize, etc. Kill the sides of the narrative, if friends are arguing over who fault or who belongs with whom, refuse to pick a team, say something flat and boring like, "cmon, this is stopid, just drop it bro". If that does not work, contact your nearest officer, this should be your last resort, like people getting spicy and fighting each other or yelling / arguing yea. Before contacting the nearest officer in your area, try to call a ceasefire, explain to them, seperate the spicy people, if that does not work, de-escalate 'em one-on-one, talk to them or smthing, yea. Now, if those don't work just call backup breh, get 16 tough looking men with sunglasses wearing the same outfits. Intimidate your friends and call a ceasefire, if they still don't well, yea, thats a real problem right there.
                 

                 WE, THE WINGPEOPLE FOUNDATION, DO NOT TAKE ANY RESPONSIBLITY IF ANYTHING BAD HAPPENS BECAUSE OF THESE ABOVE TEXT</em></p>
                `
            },
            {
                id: "ending-classC",
                title: "Conclusion",
                video: "",
                minSeconds: 15,
                text:`
                <p style="white-space: pre-wrap;"><em>Now you've learned the more advanced methods of shipping. I send you off hoping you use these skills you might of totally learned to create the world a better place. The next course will get you a Class D license, but you most likely won't use that, that is for officers which you technically could become. Okay cya!! :3 - Your totally handsome organizer: Nguyen Ngo</em></p>
                `
            },
        ],
        quiz: [
            {
                q: "What should you do first when a civil war breaks out?",
                options: ["Recruit more men to counter this", "Abandon ship and pull the plug!", "Jump the leader of the other group"],
                answer: 1,
                why: "Do not attempt to jump the leader of the other group, you will just make your cause look bad. Recruiting more men to counter this should be your last resort.",
            },
            {
                q: "Should you give Nguyen some Budak?",
                options: ["Yes", "Nah, frick him"],
                answer: 1,
                why: "'Don't buy strangers Budak' - Nguyen",
            },
            {
                q: "Should you invite the 2 people to every single small event?",
                options: ["Yes", "Nah"],
                answer:  1,
                why: "You can invite them to every single small event, but inviting them to only some of the small events will create scarcity and make them water to see each other. (trust",
            },
            {
                q: "How should you leave a conversation?",
                options: ["Running away", "Wait for them to get very in the conversation THEN run away", "Distract them THEN run away", "Cry, and THEN run away"],
                answer: 1,
                why: "You should wait for them to get into each other in the conversation then you should run away so they won't notice until it's too late."
            },
            {
                q: "How do you rejoin a conversation when they're very focused right now?",
                options: ["Casually walk in", "Don't join in", "Rejoin and ask, 'What did I miss?'", "Cry because of how sad you are :("],
                answer: 1,
                why: "You shouldn't cry, thats not nice. Don't rejoin and say something corny like 'What did I miss?', and casually walking in when they're really focused will break their focus and yeah. Just don't join in if they're focused on each other and let them cook."
            },
            {
                q: "Should you leave 1 of them out for the upcoming concert?",
                options: ["Yes", "No"],
                answer: 1,
                why: "Do NOT keep one of them out of a major event. That is how they feel left out."
            }
        ]
    },
    {
        id: "leadership-war-stuff",
        title: "Leadership & War Stuff",
        blurb: "A cool course where you can become an officer and get a Class B license. Here, you will learn about leadership and civil war stuff.",
        requires: "advanced-shipping",
        licenseClass: "B",
        passMark: 80,
        lessons: [
            {
                id:"introB",
                title: "Introduction",
                video: "",
                minSeconds: 10,
                text:`
                <p style="white-space: pre-wrap;"><em> Hello my good WingPeople, in this course, you will learn how to lead as an officer and you will get your Class B license. The test at the end of the course will definetly be much much harder to make sure you know what you're doing. If you use ChatGPT or an LLM, well, that's your fault, you'll just get fried by me.</em></p>
                `
            },
            {
                id:"leadershipstuff",
                title: "Leadership Stuff",
                video: "",
                minSeconds: 40,
                text:`
                <p style="white-space: pre-wrap;"><em>Leadership is a skill much needed if you want to become an officer of The WingPeople Foundation. You need the skill of Leadership in order to lead your WingPeople peers.
                
                When you're leading people, you need to make sure you're a good example, not a little bum who plays GTA 6 in their officeer every day. For example, make sure all your decisions are transparent. Transparent decisions makes sure your people understand what you are doing and can better support you.
                
                You also shouldn't be doing all the work, hand off tasks to some of your people, this helps them build decision makeing skills and independency, makeing sure that if you aren't there, they can still operate on their own.
                
                People value their freedom, don't censor them, unless it is like a speech or something important like that. Also, do NOT punish little and small honest mistakes. This builds some trust for you.
                
                If you mess something up, apologize, admit if you did it, follow on your commitments, and build trust, not popularity through some crackhead stuff.
                
                Lead with your strengths, and try to work on your weaknesses. Not everybody is perfect, most especially leads. Pause before reacting, get details upon your numbers before doing anything.
                
                Get a lot of feedback from your people. Know what they want, know what they don't want.</em></p>
                `

            },
            {
                id: "common-sense",
                title: "Common Sense",
                video: "",
                minSeconds: 40,
                text:`
                <p style="white-space: pre-wrap;"><em> In this kind of role, common sense is a really important concept. You may know important sense, but it is important that you know other common sense related stuff.
                
                Anticipating outcomes, you must know how to reconize how one action can lead to another before acting, For example, knowing that leaving perishable food out leads to spoilage, or too much money can lead you to debt, then homelessness. You must also look past immediate results to consider unintended ripple effects, such as realizing that talking a shortcut on programming a platform, will result in extra programming work later.
                
                Reading your environment, pay attention to your surroundings rather than acting on autopilot. Examples include looking both ways before crossing a stree, stepping aside so otheres can exit an elevator first, and not blocking doorways or walkways with your feet straight out or something like that. You must also be able to reconize basic physical hazards without needing formal instruction, such as using oven mitts for hot pans, checking the weather before heading out, or keeping a safe distance from unpredictable traffic.
                
                Social awareness, this one is important for the field of being a WingPerson, you must understand h ow your behavior affects the people arround you. Simple habits like cleaning up after yourself in public spaces and avoiding playing loud audio on speaker on a public transportation vehicle are some examples of good habits that supports good social awareness. You should also be able to spot whether someone is giving uncomfortableness about something. If they look around a lot or give very short answers and not engaging very much in the conversatin, that is your sign that they don't want to be in that conversatin. Also avoid checking your phone during a serious conversation unless it is an absolute emergency like WW3 started or some guy with a 16 feet shotgun is in a building.
                
                Self regulation and accountability, know your limits and reconize when a task requires specialized expertise rather than putting on a blindfold and doing 3 spinsies and flipping a coin to decide your choices. Learn from your experiences, adjust your choices based on some of your pasat mistakes instead of doing the same thing again and again that consistently produces bad results.
                </em></p>
                `
            },
            {
                id: "organize-shipping",
                title: "Organizing Ships",
                video: "",
                minSecond: 40,
                text:`
                <p style="white-space: pre-wrap;"><em> As you are now climbing up the status later or whatever they call it, you should also keep mental notes. For example, instead of guessing what might bring 2 people together, pay attention to small details they drop in normal conversations, like, their shared hobbies / interests, schedules and free time, and their comfort levels. Keeping track of these in your head can help you bring them together by using these variables to your advantage.
                
                You can also map out a "pipeline" if you want. Rather than try to force everything in one day, spread your efforts across a few weeks. For example, putting them in a small, low-pressure setting on Day 1, like in just a table with some other small ammount of people. Then, a few days later, you can create an easy reason for them to interact again, like a shared group chat for a hangout or asking one to help the other with something small. Once they've talked a couple of times, pause your planning for a week or twop if they reach out to each other on their own. This is an example of what you could plan out if you wanted to.
                
                The easiest way to have a very your ship turn into a full on war with some dude on a roof with a sniper is if people find out what you are planning. Never make a litteral notes of what you're going to do. If someone finds it or takes a picture of it, it imediately feels weird and you're going to get canceled. You should also work solo, unless it is very serious and you really want another person to work with you.</em></p>
                `
            }
        ],
        quiz: [
            {
                q: "You are standing at a doorway doomscrolling, and you notice an old lady walking toward you, what should you do?",
                options: ["Say hi", "Give her spare change", "Move out of the way", "Pull out a shotgun"],
                answer: 2,
                why: "It is part of common sense to move out of the way for the old lady to walk through."
            },
            {
                q: "A lot of feedback is being recieved about a paycheck, what should you do?",
                options: ["Flip them all off and walk away with dramatic explosions", "Pull out a machine gun", "Reject that pay raise", "Negotiate the pay raise", "Give them the pay raise"],
                answer: 3,
                why: "You should definetly listen to the feedback given to you, but you should also plan out that feedback and make sense of it before acting on anything."
            },
            {
                q: "There is a toxic ship some rogue dude is forcing 2 pple together, what should you do?",
                options: ["Recruit an army and confront em", "Negotiate", "Let it go, they're the superior here"],
                answer: 0,
                why: "There is no reason someone would need to force 2 people together, unless they are being threatened or something. If they're being threatened, this is out of your control and go tell an adult or whatever they say."
            },
            {
                q: "You should plan out what you are going to do with your ship on a chart or callendar.",
                options: ["True", "False"],
                answer: 1,
                why: "It is good to plan out your ship, but you should DEFINETLY NOT record it on a piece of paper or your phone because of discovery and security reasons, unless you are absolutely confident that you can keep it a secret and have put in security measures."
            },
            {
                q: "Who is the Founder of The WingPeople Foundatin?",
                options: ["Bobby Chen", "Lebron James", "Nguyen V. Ngo", "Charles Tran", "Tom Bobleson"],
                answer: 2,
                why: "You've better have gotten that right..."
            }
        ]
    },
    {
        id: "final-exam",
        title: "Final Exam",
        blurb: "The Final Exam of Doom",
        requires: "leadership-war-stuff",
        licenseClass: "A",
        passMark: 85,
        lessons: [
            {
                id: "prep",
                title: "Prep or smthing idk",
                video: "",
                minSecond: 15,
                text:`
                <p style="white-space: pre-wrap;"><em>It may occur to you, that this is the one and only tab. Why? Because this Final Exam will be the gruelist, saddest, most statistically impossible Exam you have ever taken. So, I hope you got this?? Yea, also no AI, your WIFI router will be banned from the website if AI use is detected, and don't think using a VPN will work, it will block you at the END of the Exam so you will be tortued then not able to recieve the license. And yea, Class A license is reserved for only the best of the best, so buii!
                
                I warn you, these questions, you have not been learning, not been studying for, this is not for the weak minded...</em></p>
                `
            }
        ],
        quiz: [
            {
                q: "Who is a WingPerson and what is their purpose?",
                options: ["To ship people together at all cost", "To ship people", "All of the options above and below"],
                answer: 1,
                why: "You shouldn't ship people at all cost, but you should still ship people just not at all costs.",
            },
            {
                q: "Who is the Founder of The WingPeople Foundation?",
                options: ["Nguyen V. Ngo", "Elon Musk", "Bobby Chen", "Charles Bunderson", "Rosy Baracha"],
                answer: 0,
                why: "You better have gotten that right..."
            },
            {
                q: "How do pigs fly?",
                options: ["Yes", "They don't", "No correlation to The WingPeople Foundation", "All of the above"],
                answer: 0,
                why: "Pigs fly, they can't fly and not fly at the same time."
            },
            {
                q: "How do you cook steak?",
                options: ["Just cook it", "Put butter in pan, slam the oven max up, throw in the steak, shut it up, and let it sit there for 60 minutes", "Put butter in pan, slam the oven temp to medium, shut it up, let it sit for 40 minuts", "Son, just get a flamethrower and burn that stake open", "Hire Gordon Ramsey to cook it for you", "Rage quit"],
                answer: 3,
                why: "Watch your grammer..."
            },
            {
                q: "Translate the following phrase: 'As the skibidi sigma boii of the great Toilet Empire, I declare War on the no-rizz not-sigma, can't mog, no Latina Baddie, United States of America. From my times as a young skibidi sigma rizzing boii, I've yearned for the mogging of Kings, where I can mog everyone I see, mog them non-latinas, no butt bums.'",
                options: ["I'm tired boss...", "As the King of the Great Empire, I declare war on the United States of America. From my times as a young child, I've yearned to gain power over those ruthless Kings who keeps allll the powers to themselves.", "As the Prime Minister of the Great Empire, I declare war on the United States of America. From my times as a young child, I've yearned to gain power over those ruthless Kings who keeps allll the powers to themselves.", "What is this son? 😭"],
                answer: 2,
                why: "If you got it right! You officialy understand a new language! If you didn't get this right, son, what are you doing, go do this course again..."
            },
            {
                q: "Should you try and ship somebody by planning something so they somehow 'acidently' meet up?",
                options: ["No, this is a bad way and can backfire on you very quickly", "Yes, this is a good way to ship people together", "No, doing this may create unseen variables that could cause a civil war", "Yes, this is a good way to force them to get together"],
                answer: 1,
                why: "This is a good way to get people together, but it also shouldn't be a way to FORCE people together."
            },
            {
                q: "Should you let someone borrow your WingPeople Licence for 1 day?",
                options: ["No, they could lose it and that is too risky", "No, you shouldn't give your licenses to other people", "Yes, it is very harmless and nothing can happen", "Yes, as long as they promise only that day for a 'temmporary pass'"],
                answer: 1,
                why: "Definetly don't give your personal information to other people, well, unless you want to or something, its not like The WingPeople Foundation is nation-wide established..."
            },
            {
                q: "What is '4+50-7883+347865-388591 * 3578854(x) * 494 > 39827(x) + 262 - 32 x/x * 2124'",
                options: ["YOU MF HOW AM I SUPPOSED TO KNOW", "Erm, I used ChatGPT!", "x < 0.00000000O5935014446191848", "x > 1", "x < 1", "x < 0.0000008717O82047152"],
                answer: 0,
                why: "Yea if you got this right, yea noice, you arent supposed to know... unless you did all that math... if you did all that math im so sorry bro 😔",
            }
        ]
    }
];