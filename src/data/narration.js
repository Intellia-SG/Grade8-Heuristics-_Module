import { say,ask } from '../audio.js';
export const introNarration=()=>[say('Welcome to Heuristics. Join Nova to explore practical strategies for understanding unfamiliar mathematical problems, testing ideas and explaining your reasoning.')];
export const wonderNarration=()=>[say('A heuristic is a useful strategy for making progress on a problem. You might draw a diagram, look for a pattern, work backwards or make an organised list.'),ask('Which strategy would help you make the information clearer?')];
export const storySlides=[
 {body:'Nova and the maths club are planning a charity fair. They have a budget, a timetable and several activities to organise. The information is spread across the problem, so Nova must decide what matters first.'},
 {body:'A heuristic is a practical strategy that helps solve a problem. Nova can draw a diagram, make a table, look for a pattern, work backwards or test a sensible guess.'},
 {body:'The club needs to place stalls in a rectangular hall. Nova sketches the hall, labels the known side lengths and marks the entrance. The diagram makes the relationships easier to see.'},
 {body:'The club arranges chairs in rows. Each new row has two more chairs than the previous row. Nova records the row number and chair count in a table, then describes the rule.'},
 {body:'Nova is given the final amount after two changes. She reverses the last change first, then undoes the earlier change to recover the starting amount.'},
 {body:'A puzzle asks how many adult and child tickets were sold. Nova makes a reasonable trial, checks the total and the difference against the clues, then adjusts the trial if needed.'},
 {body:'Nova needs to list all possible stall layouts. She records the options in a consistent order so that each arrangement is considered exactly once.'},
 {body:'Nova estimates the total before calculating exactly. After solving, she compares the answer with the estimate, checks the units and rereads the question to make sure she answered what was asked.'}
];
export const storySlideNarration=index=>[say(storySlides[index].body)];
export const simulationGuidance=[
 [say('A labelled diagram turns written information into a visual model. Mark the known lengths and identify what the question asks.')],
 [say('A pattern table organises related values. Compare consecutive figures, describe the change and test the rule.')],
 [say('Work backwards by undoing operations in reverse order. Undo the last operation first, then continue until you reach the starting value.')],
 [say('Guess, check and improve means choosing a sensible trial, testing it against the conditions and adjusting it when needed.')],
 [say('Eliminate possibilities by checking every clue. Cross out candidates that fail a condition and verify the remaining answer against all clues.')]
];
export const reflectNarration=()=>[say('You have explored different heuristics and learned how to choose a useful strategy for an unfamiliar problem.'),ask('Which strategy will you choose first next time, and why?')];
export const encouragementNarration=()=>[say('Good reasoning. Keep testing your strategies and checking your answers.')];
