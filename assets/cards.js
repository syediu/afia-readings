
'use strict';
const cover='./assets/kitten.webp';
const $=id=>document.getElementById(id), app=$('app'), modal=$('dialog');
const drawings={
book:'<path fill="#12a087" stroke="none" d="M2 5Q7 3 12 7Q17 3 22 5V19Q17 17 12 21Q7 17 2 19Z"/><path stroke="#fff" d="M12 8V19M5 8Q7 8 9 9M15 9Q17 8 19 8"/><path stroke="#e89228" d="M12 2v1M6 1.8l1 1M18 1.8l-1 1"/>',
plan:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1" stroke-width="2.4"/>',
expand:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',
shrink:'<path d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
tip:'<path d="M9 17c0-3-4-4-4-8a7 7 0 1114 0c0 4-4 5-4 8zM10 21h4"/>',
play:'<path fill="currentColor" d="M6 4v16l13-8z"/>',
close:'<path d="M5 5l14 14M19 5L5 19"/>',
listen:'<path d="M4 10A8 8 0 0120 9c0 5-5 5-6 9-1 5-8 4-8-1M8 10a4 4 0 118 0M8 10c5 0 4 6 1 5"/>',
star:'<path fill="#ffcc4f" stroke="#b46e09" d="M12 2l3 6 6.7 1-5 5 1.2 7-6-3.3L6 21l1-7-5-5 7-1z"/>',
move:'<circle cx="12" cy="4" r="2"/><path d="M3 6l9 5 9-5M12 11v4l-5 6M12 15l5 6"/>',
pen:'<path d="M4 16L17 3l4 4L8 20l-6 2zM14 6l4 4M4 16l4 4"/>',
heart:'<path d="M12 21L3 12C-2 4 7 0 12 6c5-6 14-2 9 6z"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>'
};
function ic(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+drawings[k]+'</svg>'}
const plan=[],deck=[];
function section(title,mins,guide){plan.push({title,mins,guide,start:deck.length})}
function add(x){deck.push({...x,ch:plan.length-1})}
function panel(title,desc,tip,icon='listen',next='Next'){add({type:'panel',title,desc,tip,icon,next})}
function word(w,tip,mode='',cue='Read it aloud.',next='Next'){add({type:'word',w,tip,mode,cue,next})}
function pick(options,answer,tip,cue='Which one did you hear?'){add({type:'pick',options,answer,tip,cue})}
function rest(title,desc,tip){add({type:'rest',title,desc,tip,icon:'move',next:'Continue'})}
function show(w,tip){word(w,tip,'picture','', 'Next')}

const library=[];
function registerLesson(lesson){library.push(lesson)}
