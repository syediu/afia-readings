'use strict';
// Each unit includes one carefully sequenced, untimed deck. Timing is for the parent.
const blocks=[
 ['Remember',5,'Revisit five familiar words. Try each word once, help if needed, then read the set again in a different order.'],
 ['Listen first',6,'Spend about two minutes per listening game. Use Hint for the words to say. Take turns as the speaker.'],
 ['Sound and print',6,'Look at the new spelling, make its sound and trace it. Then mix it with familiar spellings.'],
 ['Build and blend',9,'Demonstrate the first word. Read the next together. Allow Afia to lead the last two. Reread each word in one color.'],
 ['Change one sound',6,'Read each card. Compare it with the last one. Point to the part that changed and say its new sound.'],
 ['Spell with tiles',7,'Say the target in Hint, then hide it. Use the letter tiles to spell from left to right. Read back each completed word.'],
 ['Find the word',6,'Read the clue aloud. Let Afia point to the answer. Ask her to read all three choices to verify it.'],
 ['Teacher Afia',5,'Let Afia teach a toy for two minutes. Then dictate the words, one at a time. Write with a pencil or trace in the air before revealing.'],
 ['Read together',6,'Share the story, retell it and reread it. Ask one question about the text and one about the idea behind it.'],
 ['Read on your own',4,'Give Afia time to read five words. Mark what happened on the first try. Support any missed words, then choose a favorite to reread.']
];
const sounds={
 a:'Use the first sound of apple. Keep it short, as in mat.',
 i:'Use the first sound of itch. Keep it short, as in sit.',
 o:'Use the first sound of otter, as in hot. Follow your normal pronunciation.',
 u:'Use the first sound of up, as in sun. Keep it relaxed.',
 e:'Use the first sound of egg, as in bed. Contrast it with the vowel in bag.',
 m:'Close your lips and hum the first sound in moon.',
 t:'Make a quick /t/ as in top. Stop before adding a vowel.',
 c:'Use the quick /k/ at the start of cat.',
 s:'Make a soft, steady hiss as in sun.',
 n:'Hold the first sound of nose. Keep your tongue behind your upper teeth. Feel the hum in your nose.',
 p:'Let a small puff of air escape as in pan. Finish the sound quickly, with no added “uh.”',
 f:'Rest your top teeth on your lower lip. Blow gently as in fan. Keep the air going.',
 r:'Start the word red slowly. Hold the first sound briefly before the vowel. Avoid saying the letter name.',
 d:'Tap your tongue just behind your upper teeth. Make the brief sound at the start of dog.',
 g:'Make the short sound at the back of your mouth as in gum. Use this same sound at the end of pig.',
 h:'Feel a soft breath on your palm as you start hat. Glide straight into the vowel.',
 b:'Close both lips, then release them as in ball. The tongue stays down.',
 l:'Touch the tip of your tongue just behind your top teeth. Hold the first sound in leaf.',
 j:'Use the quick first sound of jam. Say it as one sound, then try jet.',
 w:'Round your lips as you begin water. Move straight into the vowel. Try wag and wig.',
 sh:'Put a finger to your lips. Say “shhh.” Point under both letters with one finger. They make one sound.'
};
const known={2:'tap',3:'nap',4:'sat',5:'tin',6:'tip',7:'dog',8:'cat',9:'sun',10:'bed',11:'sip'};
const newWords={tan:'a light brown color',rap:'a quick knock',tip:'the very end of something',rid:'to get free of something, as in get rid of a mess',cot:'a small bed',lab:'a place where people do experiments',cut:'to divide something with scissors',fed:'gave food to someone',wit:'the ability to think of something clever or funny',rush:'to hurry'};
const units=w=>w.match(/sh|./g);
const sayUnits=w=>units(w).join(' · ');
const contrast=(from,to)=>units(to).findIndex((s,k)=>units(from)[k]!==s);
const readLine=s=>s.replace(/\[([^\]]+)\]/g,'<b>$1</b>');
function addAdventure(d){
 const lessonInfo={
  ...d, intro:d.goal, headings:blocks.map(b=>b[0]),
  parentGuide:'<p><b>'+d.focus+'</b></p><p>'+d.goal+'</p><h3>What to listen for</h3><p>'+d.support+'</p><h3>Before you start</h3><p>Have a pencil, paper and a toy handy. You say the sounds and read prompts aloud. Tap Hint to see the teaching script. Tap again to hide it. The TV mirrors hints too.</p><h3>How to use the hour</h3><p>Each section has a time budget. Model once, try together and give Afia a turn. Use any extra time to reread in a different order, make a sentence or let her teach you. Cards always wait for you.</p><h3>What counts as independent?</h3><p>Mark “On my own” when Afia reads a word without a clue, even if she sounds it out slowly or corrects herself. Mark “With help” when you provide a sound or a word. You can go back to change a mark.</p><p>The last word is new. Try it before offering help. The review round updates the latest results and keeps the first score visible. Marks stay in this browser when storage is available.</p>',
  build(){
    const block=k=>section(...blocks[k]);
    block(0);
    panel('Warm up together','Read each word. Then say it in a sentence.', 'Give her time to try. If she needs help, say each sound and blend together. '+d.goal,'book');
    for(const w of d.review) word(w,'Ask “What does this say?” Then blend '+sayUnits(w)+' into '+w+'. Ask for a sentence or action.','plain','What does it say?');
    block(1);
    for(const [name,game,answer] of d.hear) {
     panel(name,'Listen to your grown-up. Now it’s your turn.',game+' '+answer,'listen','Switch roles');
     panel('Your turn to lead','Try it again. This time, you are the teacher.',answer+' Repeat the game in a new order. Let Afia tell you if you get one wrong.','book');
    }
    block(2);
    for(const s of d.sounds){
     word(s,sounds[s]+' Let Afia trace the shape in the air as she makes the sound.','single',s==='sh'?'Two letters. One sound.':'Make the sound.');
     const ex=d.models.filter(w=>units(w).includes(s)).slice(0,3);
     panel('Sound detective','Listen for the sound. Is it first, in the middle or last?', 'Say these slowly, one by one. '+ex.map(w=>w+' ('+['first','middle','last'][units(w).indexOf(s)]+')').join(', ')+'. Give her a turn to say another example.','listen');
    }
    const recall=[...new Set([...d.sounds,...units(known[d.number]),...d.sounds.slice().reverse()])];
    for(const s of [...recall,...d.sounds.slice().reverse()])word(s,sounds[s]+' Try to say it before I do.','single','What sound?');
    block(3);
    d.models.forEach((w,k)=>{
      const parts=units(w), pair=parts[0]+' '+parts.slice(1).join('');
      word(parts.join(' '),'Point under each sound in order. Say the sounds of '+sayUnits(w)+'. '+(parts.includes('sh')?'Use one tap for the two letters sh.':'Give the middle vowel its own tap.'),'sounds',k===0?'My turn. Listen.':k===1?'Let’s try together.':'Your turn.','Group');
      word(pair,'Start with '+parts[0]+'. Read the red ending '+parts.slice(1).join('')+'. Try it with no extra sound between the parts.','split','What is the ending?','Blend');
      word(pair,'Move a finger under the word. Join the parts, then say “'+w+'” at speaking speed.','merge','Blend the sounds.');
      word(w,'Wait for her to try. '+(d.builds.find(t=>t[0]===w)?.[1]||'Let her use the word in a sentence.')+' Can she say the word again?','plain','Read it smoothly.');
    });
    block(4);
    d.chain.forEach((w,k)=>{
      if(!k){word(w,'Read “'+w+'” together. Keep it in mind to compare with the next card.','plain','Remember this word.');return}
      const prev=d.chain[k-1],pos=contrast(prev,w),where=['first','middle','last'][pos],a=units(prev)[pos],b=units(w)[pos];
      word(w,'“If that was '+prev+', what is this?” The '+where+' sound changed. Have her find the change before showing it.','plain','Which sound changed?','Show change');
      add({type:'compare',prev,w,pos,cue:'Say the changed sound. Read both words.',tip:'The '+where+' sound went from '+a+' to '+b+'. '+sounds[b]+' Now read the pair in reverse order.'});
    });
    block(5);
    d.builds.forEach(([w,clue,extras],k)=>{
     const seq=units(w),tiles=[...seq,...extras.split('')];
     // Use a fixed shuffle so the same card stays put when revisited.
     let z=(d.number*43+k*11);
     for(let j=tiles.length-1;j>0;j--){z=z*37%1033;let p=z%(j+1);[tiles[p],tiles[j]]=[tiles[j],tiles[p]]}
     if(tiles.slice(0,3).join('')===w)tiles.reverse();
     add({type:'spell',w,clue,tiles,tip:'Say “'+w+'.” Hide this hint and ask her to tap one tile per sound. '+sayUnits(w)+'. '+(w.includes('sh')?'Choose sh as one tile.':'Use Undo to change one tile.')+' Reread the whole word.'})
    });
    block(6);
    d.choose.forEach(([answer,more,clue],n)=>{
      let options=more.split(' '); options.splice((n+d.number)%3,0,answer);
      add({type:'pick',options,answer,clue,cue:'Find the word.',tip:'Read the clue aloud. Then let Afia read the choices. The answer is “'+answer+'.” If needed, point under '+sayUnits(answer)+' as you blend. Have her explain how she knows.'});
    });
    block(7);
    panel(d.teach[0],'Teach your grown-up or a toy.',d.teach[1],'book','Dictation');
    for(const w of d.write){
     panel('Listen and write','Tap the sounds. Write one spelling for each sound.','Say “'+w+'.” Have Afia repeat it, tap each sound and write it. Offer air writing or paper tiles. Keep the answer hidden until she has tried.','pen','Check');
     word(w,'Read her spelling as written. Compare with '+sayUnits(w)+'. Help her fix one sound and reread the word.','plain','Check your spelling.');
    }
    block(8);
    panel('Let’s share a story','You read the green words. I’ll read the rest.','Read from left to right. Pause before each green word. Let her blend it. Then reread the whole line naturally.','book','Read');
    d.lines.forEach((line,k)=>add({type:'line',html:readLine(line),tip:(line.includes('[')?'Afia reads '+line.match(/\[([^\]]+)\]/g).map(v=>v.slice(1,-1)).join(', '):'Read this line aloud to Afia')+'. Read the line together once more. '+(k===d.lines.length-1?'Ask her to describe what she imagines before revealing the picture.':'What do you think will happen next?'),next:k===d.lines.length-1?'Reveal':'Next'}));
    add({type:'art',tip:'Ask Afia what she notices. '+d.alt+' Let her explain which part of the story this shows.'});
    for(const [question,answer] of d.questions)panel(question,'Tell me in your own words.',answer,'listen');
    add({type:'reread',html:d.lines.map(s=>'<div>'+readLine(s)+'</div>').join(''),tip:'Reread the green words together, then the whole story with expression. Let Afia retell it without looking at the screen.'});
    block(9);
    for(const [j,w] of d.check.entries())add({type:'assess',w,tip:'Let her try before helping. Mark her first attempt. If needed, join '+sayUnits(w)+' and say '+w+'. '+(j===4?'A new word! It means '+newWords[w]+'.':'Accept a self-correction as independent.')});
    add({type:'result',tip:'Use this as a practice note. Revisit words that needed help. Offer one easy success before you finish.',next:'Celebrate'});
    add({type:'end',tip:'Praise a specific effort, such as checking the last sound or blending again. '+d.support});
  }
 };
 registerLesson(lessonInfo);
}
