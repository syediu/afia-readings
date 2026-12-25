// Lesson content. Use one section() per block and end with a celebration.
registerLesson({
  id: 'firstwords-af-v1',
  title: 'First words',
  intro: 'Start with your voices, then build at, mat, sat and cat. Use the Hint button on each card for the teaching script.',
  story: 'A <b>cat</b> <b>sat</b> on a <b>mat</b>.',
  prompts: {m:'Hum with your lips closed.',t:'Make the first sound in top.',a:'Say the first sound in apple.',cat:'Say the name of the animal that meows.',mat:'Say the word for a small rug by the door.',sat:'Say the past tense of sit.',at:'Say the last word in “What are you looking at?”'},
  headings: ['Listening','Letter sounds','Movement break','Two sounds','Three sounds','Water break','First sounds','Teacher time','Your turn','A tiny story'],
  parentGuide: '<p><b>Today’s goal</b> is to help Afia turn sounds into one spoken word. Reading “at” together counts as a win.</p><h3>Before you begin</h3><p>Bring a toy, a pencil and three scraps of paper. Air writing works too. Turn the phone sideways for the TV. You are the voice of this lesson.</p><h3>How to teach a card</h3><p>Tap <b>Hint</b> for the exact prompt, then tap it again to hide it. Hints also appear on a mirrored TV. Tap the big word or the green button to move on. Use Back to repeat.</p><p>Say the sound, give Afia a turn, then try together. Keep mmm and sss smooth. Use the a in apple, a quick t in top and a quick c in cup. Keep “uh” off the ends.</p><h3>When she gets stuck</h3><p>Point under the letters from left to right. Slowly join the sounds, say the word normally and let her echo. If she guesses from the ending, ask her to check the first sound. Try again later.</p><h3>Set your own pace</h3><p>The hour includes play, drawing, repetition and two breaks. No cards advance on a timer. Stop after “at” or “mat” if she is tired. Plan lets you jump anywhere or finish early. Home keeps your place on this device when storage is available.</p><p>On a keyboard use left and right to move, H for a hint, and P for the plan.</p>',
  build() {

    section('Listen and blend',5,'Leave the letters hidden. Say two parts slowly, then say them together. Take turns. Give her a few seconds to think.');
    panel('Let’s play echo!','Listen to me. Then copy my sounds.','Say “mmm” with your lips together, then “sss” like a snake. Let Afia echo each one. Swap roles and copy her sounds. Spend about a minute here.');
    panel('Two parts, one word','Hold your hands apart. Bring them together as you say the word.','Say “sun … shine” with hands apart. Slide them together and say “sunshine!” Try “rain … bow” and “cup … cake.” Let her make one for you.');
    panel('Can you hear the word?','Listen, then say it fast.','Say “mmm … e” with the long e in me. Join it into “me.” Try “sss … un” for sun and “mmm … oon” for moon. Stretch the first sound straight into the rest if she needs help.');
    panel('Your turn to lead','Make a word for me to guess.','Offer “sss … ock” for sock. Then let her split a word or choose a sound for you to echo. If this is hard, join the sounds yourself and have her copy you.','heart');

    section('Meet m, a and t',7,'Try each sound together, trace it in the air and try it alone. Use the short a in apple throughout. Say a quick t without adding “uh.”');
    word('m','Close your lips and hum “mmmm” as if something tastes delicious. Ask her to feel the vibration. Say “moon” and let her stretch its first sound.','single','Make the sound.');
    word('a','Open your mouth for the short a in apple. Hold the vowel briefly. Ask her to echo you. The letter name “ay” makes a different sound.','single','Make the sound.');
    word('t','Make one short, quiet /t/ as in top. Touch your tongue just behind your top teeth and release. Avoid “tuh.” Try three light taps, each with one /t/.','single','Make the sound.');
    for(const [w,t] of [['a','Ask for the first sound in “apple.”'],['m','Ask her to hum with closed lips.'],['t','Look for a quick /t/ with no extra vowel.']])word(w,t+' If she gives the letter name, say “Yes, and its sound here is…” Model it, then try again.','single','What sound?');
    pick(['a','t','m'],'m','Say “mmm.” Have Afia point, then tap her choice. If you are mirroring, you can tap for her.');
    pick(['t','m','a'],'a','Say the short a in apple. Ask her to point to the letter that makes that sound.');
    pick(['m','t','a'],'t','Say /t/ as in top. Ask her to choose. If unsure, touch each letter and say its sound together.');

    section('Move and stretch',5,'Take five minutes away from the screen. You can end here if she needs a rest.');
    rest('Move like a kitten','Stretch, take tiny steps and curl up for a pretend nap.','Look away from the screen. Stretch for a minute, follow her silly animal walks for two minutes, then have some water. The timer is optional.');

    section('Make at',6,'Model it, do it together, then let her try alone. This is a good stopping point for a shorter session.');
    word('a','Hold the short a in apple. Let her keep it going while you move to the next card.','single','Stretch the sound.');
    word('t','Finish with a tiny /t/. Demonstrate slowly once, then invite her to try.','single','A quick sound.');
    word('a t','Point at the dots from left to right. Say the short a, then a quick /t/. Slide your finger through the air as you tap Blend.','split','Say each sound.','Blend');
    word('a t','Keep the short a going right up to the /t/. Say “aaaat,” then “at.” Invite Afia to copy you.','merge','Slide the sounds together.','Try again');
    word('a t','Let her lead. If she pauses too long between the sounds, hold the short a while your finger moves to t.','split','Your turn.','Blend');
    word('a t','Say it in one breath together. Ask her to point at something while you say “Look AT the door.”','merge','Say it smoothly.');
    word('at','Wait a few seconds. Help if needed. Say “You put two sounds together!” This is a good place to stop. Open Plan and choose Finish today whenever you like.','plain','Can you read it?');
    panel('Two sounds together!','High five! Shall we try one more sound?','If she is comfortable, keep going. Otherwise repeat “at” together once, then choose Finish today from Plan.','star','Keep going');

    section('Build mat',8,'Join m to at. Read the new word before revealing its picture. Then make it with three paper letters or trace each in the air.');
    word('at','Ask “What does this part say?” If she needs help, stretch the short a into a quick /t/.','red','What does this part say?');
    word('m','Hold a gentle “mmmm.” Keep your lips closed until the short a starts.','single','Get the first sound ready.');
    word('m a t','Say each sound as you point. Stretch /m/ into the short a and stop with /t/. If needed, do it once yourself and once together.','sounds','Touch each sound in the air.','Join a and t');
    word('m at','Ask “If this red part says at, what happens when m comes first?” Run “mmm” into “at” without a pause.','split','Join the two parts.','Blend');
    word('m at','Trace under the word. Start slowly, “mmmaaat,” then say “mat” at normal speed. Let her try next.','merge','Slide and read.');
    word('mat','Give her a quiet moment to try. If needed, go back and read it together. Tap for the picture after she has had a turn.','plain','Read the word.','Show picture');
    show('mat','Ask “Where have you seen a mat?” Pretend to wipe your feet on a mat. Say “I wipe my feet on the mat.”');
    panel('Build it with me','Use paper letters or write in the air.','Write m, a and t on separate scraps. Mix them. Say “mat” slowly and help Afia arrange the letters left to right. Take away m, read “at,” then put m back. Repeat twice.','pen');
    word('mat','Let her read it to a toy. If she can only do it with you, celebrate doing it together. You can finish here before adding more letters.','plain','Read it to a toy.');

    section('Water and wiggle break',5,'Step away. Continue only if she is interested. Repeat the first word on another day if that is enough.');
    rest('Time for a wiggle','Shake out your hands, sip some water and take a little walk.','Take a real break. After a few minutes, let Afia choose whether to stop, repeat mat or learn two more words.');

    section('Change the first sound',8,'Keep at in place. Introduce s and the hard c in cat one at a time. Echo the teacher’s question and pause before giving help.');
    for(const x of [
     ['s','sat','Hiss gently like a snake. Keep the air moving with “ssss.”','Say “If this is mat, what is this?” Help her start with “sss” and glide into “at.”','Ask her to stand, then sit down. Say “You sat down!” Talk about where she sat.'],
     ['c','cat','Use the first sound in cup. Make a brief /k/ without adding “uh.” This c makes /k/.','Ask “If this is sat, what is this?” Use a quick /k/ and go straight into “at.”','Ask “What sound does a cat make?” Let her tell you something about the cat.']
    ]){
     const [l,w,s,t,p]=x;
     word(l,s,'single','Try a new sound.');
     word(l+' at',t,'split','What stayed the same?','Blend');
     word(l+' at','Read “'+w+'” smoothly together. Ask her to say it again on her own.','merge','Slide and read.');
     word(w,'Let her read it in one color. Point to the first letter if she gives the previous word.','plain','Your turn.','Show picture');
     show(w,p);
    }
    for(const w of ['mat','cat','sat']) word(w,'Wait, then ask “What changed?” Help with the first sound and keep the ending the same.','family','What is this word?');

    section('Afia plays teacher',7,'Give her the teacher’s job. Make three paper words or use these cards. Let her choose who reads and check your answers.');
    panel('Teacher Afia!','Pick a toy to be your student. Teach it how to read.','Use a toy or be her student yourself. Give Afia the phone if you like. For two minutes, let her ask you for sounds, point and praise your efforts.','book');
    word('sat','Have her ask you to read. Say “sat” correctly and show her how you joined s to at. Then switch roles.','plain','Teach me this word.');
    word('mat','If she is ready, ask “Is this sat?” Let her check the first letter. Confirm “It begins with m, so it says mat.”','plain','Check my first sound.');
    word('cat','Ask her to show you the part the three words share. Then let her tell the toy how to blend this word.','plain','What part do we know?');
    panel('Draw a tiny story','Draw a cat and a mat. Where did the cat sit?','Use the last few minutes to draw together. Write “cat” and “mat” on separate scraps, read them together and let her put them beside the right drawings. Or act it out without paper.','pen');

    section('Find it and read it',6,'For each choice, tap Hint to find out what to say. Close it, say the word aloud and let her point. Then try reading without colors or pictures.');
    for(const [a,w] of [[['sat','cat','mat'],'cat'],[['mat','sat','cat'],'mat'],[['cat','sat','mat'],'sat'],[['at','mat','sat'],'at']])pick(a,w,'Say “'+w+'.” Close this hint. Ask her to point to the word you said. Check the beginning, then read the whole word together.');
    for(const w of ['cat','at','sat','mat'])word(w,'See if she can read “'+w+'” on her own. Allow about five seconds. If she guesses, point to each letter, give its sound and join them together.','plain','Try it on your own.');
    word('am','Optional new word. Say “Start with the short a, then hum mmm.” See if she can blend “am.” If she says “at,” help her check the last letter. Say “I am Afia.”','plain','Bonus word. Can we try it?');

    section('A tiny story',3,'Take turns reading. You supply the little connecting words. Let her read only the words she knows, then act out the sentence together.');
    add({type:'story',tip:'You read “A,” pause for “cat” and “sat,” then read “on a” and let Afia finish with “mat.” Reread the whole sentence naturally. Ask “Where did the cat sit?”',next:'Show picture'});
    add({type:'storyPic',tip:'Ask her to act out the sentence with a toy. Praise something specific, such as “I saw you check the first letter.”',next:'Celebrate'});
    add({type:'end',tip:'Think about which sounds she knew, and whether she blended at or mat alone, with help, or by echoing. Next time, start with her easiest success and revisit one tricky step.'});
  }
});
