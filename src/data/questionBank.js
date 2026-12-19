export const WORLDS = [
 {id:1,name:'Strategy Station',icon:'🧭',theme:'Choose a useful heuristic',strategy:'Understand before calculating',color:'violet',setting:'reasoning hub'},
 {id:2,name:'Diagram District',icon:'📐',theme:'Draw and label a model',strategy:'Visualise the information',color:'cyan',setting:'geometry gallery'},
 {id:3,name:'Pattern Planet',icon:'🔷',theme:'Find and extend patterns',strategy:'Look for a pattern',color:'amber',setting:'sequence observatory'},
 {id:4,name:'Reverse River',icon:'↩️',theme:'Undo operations in reverse',strategy:'Work backwards',color:'emerald',setting:'reverse-flow bridge'},
 {id:5,name:'Trial & Improve',icon:'🎯',theme:'Test, compare and refine',strategy:'Guess, check and improve',color:'blue',setting:'solution workshop'},
 {id:6,name:'Simplify Summit',icon:'⛰️',theme:'Start with an easier case',strategy:'Solve a simpler problem',color:'orange',setting:'summit trail'},
 {id:7,name:'Systematic List Square',icon:'🗂️',theme:'List possibilities in an organised way',strategy:'Make an organised list',color:'teal',setting:'planning plaza'},
 {id:8,name:'Clue Detective',icon:'🔎',theme:'Use clues and eliminate choices',strategy:'Eliminate possibilities',color:'indigo',setting:'logic bureau'},
 {id:9,name:'Estimate Earth',icon:'🌍',theme:'Estimate and check reasonableness',strategy:'Estimate and verify',color:'rose',setting:'number checkpoint'},
 {id:10,name:'Heuristic Mastery Arena',icon:'🏆',theme:'Choose and justify a useful strategy',strategy:'Select the best heuristic',color:'violet',setting:'final challenge arena'}
];
const make=(id,question,answer,choices,hint,steps)=>{const options=choices.map(String);const raw=String(answer);const exact=options.find(v=>v===raw);const numeric=Number(raw.replace(/,/g,''));const matched=exact??(raw.trim()!==''&&Number.isFinite(numeric)?options.find(v=>{const m=v.replace(/[₹,]/g,'').match(/-?\d+(?:\.\d+)?/);return m&&Number(m[0])===numeric;}):undefined);return {id,question,answer:matched??raw,choices:options,hint,steps,narration:question,hintNarration:`Here is a hint. ${hint}`};};
const qs=[];
// World 1: identify the strategy that best fits each situation.
const strategyItems=[
 ['A school garden is rectangular. You know its length and width and need to find the area. What would help you organise the information?', 'Draw a labelled rectangle',['Work backwards','Draw a labelled rectangle','Guess randomly','Ignore the units'],'A sketch can show the length and width clearly.',['Draw a rectangle.','Label its length and width.','Use area = length × width.']],
 ['A sequence of tiles grows by the same number each time. What should you do first?', 'Look for a pattern',['Work backwards','Look for a pattern','Eliminate units','Estimate the final answer'],'Compare the change from one term to the next.',['Write the first few terms.','Compare consecutive terms.','Describe the repeating change.']],
 ['A number is multiplied by 4 and then 7 is added. The result is 31. Which strategy is most direct?', 'Work backwards',['Draw a diagram','Make a table','Work backwards','Round the numbers'],'Undo the last operation first.',['Subtract 7 from 31.','Then divide by 4.','The starting number is 6.']],
 ['You are unsure which whole number satisfies a condition. You can test a value and adjust it. Which strategy fits?', 'Guess, check and improve',['Guess, check and improve','Use a protractor','Work backwards only','Copy the question'],'A sensible trial can show whether to go higher or lower.',['Choose a reasonable trial.','Check it against the condition.','Adjust and test again.']],
 ['A puzzle asks you to find every possible pair that meets two conditions. What is a useful strategy?', 'Make an organised list',['Make an organised list','Choose a random pair','Ignore one condition','Estimate the largest value'],'A systematic list helps you record each valid possibility once.',['Choose a consistent order.','Record each pair that meets both conditions.','Check that no possibility is missing or repeated.']],
 ['A puzzle has four possible answers, but two contradict the clues. What should you do?', 'Eliminate possibilities',['Eliminate possibilities','Multiply all choices','Draw a scale map','Work backwards from nothing'],'Remove choices that cannot satisfy a clue.',['Test each clue.','Cross out contradictions.','Compare the remaining possibilities.']],
 ['A word problem uses awkward numbers. You want to understand the method before solving it exactly. What helps?', 'Solve a simpler problem',['Solve a simpler problem','Ignore the question','Add every number','Change the units randomly'],'Try smaller, friendlier numbers while keeping the structure.',['Replace the awkward values with easy ones.','Notice the steps and relationships.','Apply the same method to the original values.']],
 ['You calculate that a school bus travels 900 km in 30 minutes. What should you do?', 'Estimate and verify',['Estimate and verify','Accept every result','Use a random pattern','Remove the units'],'Check whether the result makes sense for a bus.',['Estimate a realistic distance or speed.','Compare the calculated result.','Recheck the units and arithmetic.']],
 ['You have a table of costs for 1, 2, 3 and 4 notebooks. What can the table help you notice?', 'A relationship between quantity and cost',['The colour of each notebook','A relationship between quantity and cost','The weather','The order of letters'],'A table makes the change in total cost visible.',['List quantity and total cost.','Compare each increase.','Identify the cost per notebook.']],
 ['A complex route puzzle includes several turns and distances. Which tool can help you see the route?', 'Draw a labelled diagram',['Guess the route','Ignore the distances','Draw a labelled diagram','Reverse the alphabet'],'A sketch helps organise positions and distances.',['Sketch the route.','Label each known distance.','Use the diagram to plan the calculations.']]
];
strategyItems.forEach((x,i)=>qs.push(make(`w1-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 2: diagrams and geometry models.
const diagramItems=[
 [ 'A rectangle is 9 cm long and 4 cm wide. What is its area?',36,['13 cm²','26 cm²','36 cm²','40 cm²'],'Area of a rectangle is length × width.',['9 × 4 = 36.','Area = 36 cm².']],
 [ 'A rectangle is 8 m long and 5 m wide. What is its perimeter?',26,['13 m','26 m','40 m','80 m'],'Perimeter is the total distance around the outside.',['P = 2 × (8 + 5).','P = 2 × 13 = 26 m.']],
 [ 'A triangle has base 12 cm and perpendicular height 5 cm. Find its area.',30,['17 cm²','30 cm²','60 cm²','34 cm²'],'Triangle area is half of base × perpendicular height.',['12 × 5 = 60.','60 ÷ 2 = 30 cm².']],
 [ 'A square has side length 7 cm. What is its perimeter?',28,['14 cm','21 cm','28 cm','49 cm'],'A square has four equal sides.',['P = 4 × 7.','P = 28 cm.']],
 [ 'A floor is 6 m by 4 m. Each square metre needs 3 tiles. How many tiles are needed?',72,['24','36','48','72'],'Find the floor area first, then multiply by tiles per square metre.',['Area = 6 × 4 = 24 m².','Tiles = 24 × 3 = 72.']],
 [ 'A garden is 10 m by 6 m. A 1 m wide path runs all around the inside edge. What is the area left in the middle?',32,['24 m²','32 m²','40 m²','48 m²'],'The path reduces each dimension by 2 m.',['Inner length = 10 − 2 = 8 m.','Inner width = 6 − 2 = 4 m.','Inner area = 8 × 4 = 32 m².']],
 [ 'A map uses 1 cm to represent 2 km. A road is 7 cm long on the map. What is its actual length?',14,['9 km','12 km','14 km','21 km'],'Multiply the map distance by the scale factor.',['1 cm represents 2 km.','7 × 2 = 14 km.']],
 [ 'A rectangular poster has area 54 cm² and width 6 cm. What is its length?',9,['6 cm','8 cm','9 cm','48 cm'],'Use length = area ÷ width.',['54 ÷ 6 = 9.','The length is 9 cm.']],
 [ 'A cuboid has length 5 cm, width 3 cm and height 4 cm. What is its volume?',60,['12 cm³','20 cm³','47 cm³','60 cm³'],'Volume of a cuboid is length × width × height.',['5 × 3 = 15.','15 × 4 = 60 cm³.']],
 [ 'A square field has perimeter 36 m. What is its area?',81,['9 m²','36 m²','72 m²','81 m²'],'Find one side by dividing the perimeter by 4.',['Side = 36 ÷ 4 = 9 m.','Area = 9 × 9 = 81 m².']]
];
diagramItems.forEach((x,i)=>qs.push(make(`w2-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 3: patterns and tables.
const patternItems=[
 ['The sequence is 4, 7, 10, 13, __. What is the next term?',16,['14','15','16','17'],'Find the constant difference between terms.',['Each term increases by 3.','13 + 3 = 16.']],
 ['The sequence is 2, 6, 18, 54, __. What is the next term?',162,['108','144','162','216'],'Look for a repeated multiplication rule.',['Each term is multiplied by 3.','54 × 3 = 162.']],
 ['A pattern has 5 tiles in figure 1, 8 in figure 2 and 11 in figure 3. How many tiles are in figure 6?',20,['17','18','20','23'],'The pattern adds 3 tiles each time.',['From figure 1 to 6 are 5 steps.','5 + (5 × 3) = 20.']],
 ['A taxi fare is ₹40 plus ₹12 for each kilometre. What is the fare for 5 km?',100,['₹52','₹60','₹92','₹100'],'Make a table: fixed fee plus 12 for each kilometre.',['Distance charge = 5 × 12 = ₹60.','Add the fixed ₹40.','Total = ₹100.']],
 ['A plant is 8 cm tall and grows 2 cm each week. How tall after 7 weeks?',22,['14 cm','20 cm','22 cm','24 cm'],'Start with 8 cm, then add 2 cm seven times.',['Growth = 7 × 2 = 14 cm.','Height = 8 + 14 = 22 cm.']],
 ['The number of dots follows 1, 4, 9, 16, __. What is the next number?',25,['20','24','25','36'],'These are square numbers: 1², 2², 3², 4².',['The next is 5².','5 × 5 = 25.']],
 ['A savings table shows ₹50 after 1 week, ₹80 after 2 weeks and ₹110 after 3 weeks. How much after 6 weeks?',200,['₹170','₹180','₹200','₹230'],'The savings increase by the same amount each week.',['Weekly increase = ₹30.','After 6 weeks: 50 + 5 × 30 = ₹200.']],
 ['A sequence decreases by 5: 42, 37, 32, __. What is the next term?',27,['22','25','27','28'],'Subtract 5 from the previous term.',['32 − 5 = 27.']],
 ['A matchstick pattern uses 4 sticks for 1 square and 7 for 2 joined squares. How many sticks for 5 joined squares?',16,['13','15','16','20'],'The first square uses 4 sticks; each extra joined square adds 3.',['There are 4 extra squares after the first.','4 + 4 × 3 = 16 sticks.']],
 ['A number machine multiplies the input by 4 and subtracts 3. What is the output for input 9?',33,['21','32','33','36'],'Apply the operations in the stated order.',['9 × 4 = 36.','36 − 3 = 33.']]
];
patternItems.forEach((x,i)=>qs.push(make(`w3-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 4: work backwards.
const backwardsItems=[
 ['A number is doubled and then 9 is added. The result is 25. What was the number?',8,['7','8','16','17'],'Undo the addition before undoing the doubling.',['25 − 9 = 16.','16 ÷ 2 = 8.']],
 ['A number is divided by 3, then 4 is subtracted. The result is 6. Find the number.',30,['18','24','30','42'],'Reverse the steps: add 4, then multiply by 3.',['6 + 4 = 10.','10 × 3 = 30.']],
 ['Riya spends ₹120 and has ₹380 left. How much money did she have at first?',500,['260','380','480','500'],'Add the amount spent back to the amount remaining.',['Initial money = 120 + 380.','Initial money = ₹500.']],
 ['A tank is half full after 18 litres are added. It then contains 50 litres. How much was in it before adding water?',32,['18 L','25 L','32 L','41 L'],'The final 50 L is half the tank capacity; reverse the addition.',['Half capacity is 50 L.','Before adding: 50 − 18 = 32 L.']],
 ['A number is multiplied by 5, then 6 is subtracted, giving 34. What is the number?',8,['5','6','8','10'],'Add 6, then divide by 5.',['34 + 6 = 40.','40 ÷ 5 = 8.']],
 ['A shop reduces a price by ₹75. The sale price is ₹425. What was the original price?',500,['350','425','475','500'],'Reverse the subtraction by adding the reduction.',['425 + 75 = 500.','Original price = ₹500.']],
 ['A number is increased by 12 and then divided by 4. The result is 9. Find the number.',24,['12','18','24','36'],'Reverse division first by multiplying by 4.',['9 × 4 = 36.','36 − 12 = 24.']],
 ['A baker sells one-third of the  ninety buns and then sells 20 more. How many remain?',40,['30','40','50','60'],'Find one-third of 90, subtract that, then subtract 20.',['One-third of 90 is 30.','90 − 30 − 20 = 40.']],
 ['After giving away 15 marbles, Dev has 27. How many did he have originally?',42,['12','27','32','42'],'Add the marbles given away to those left.',['27 + 15 = 42.','He had 42 marbles.']],
 ['A number is multiplied by 2, 8 is added, and the result is 40. Find the number.',16,['12','14','16','24'],'Undo +8, then undo ×2.',['40 − 8 = 32.','32 ÷ 2 = 16.']]
];
backwardsItems.forEach((x,i)=>qs.push(make(`w4-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 5: trial, check and improve.
const trialItems=[
 ['Two consecutive whole numbers add to 41. What are they?', '20 and 21',['19 and 22','20 and 21','18 and 23','21 and 22'],'Try two numbers near half of 41.',['41 ÷ 2 = 20.5.','The consecutive whole numbers are 20 and 21.','20 + 21 = 41.']],
 ['A rectangle has perimeter 30 cm. Its length is 9 cm. What is its width?','6 cm',['5 cm','6 cm','9 cm','12 cm'],'Use P = 2(L + W), then test the width.',['30 ÷ 2 = 15.','9 + W = 15, so W = 6.']],
 ['A class has 28 students. There are 4 more girls than boys. How many boys are there?',12,['10','12','14','16'],'Try splitting 28 into two groups with a difference of 4.',['Half of 28 is 14.','Move 2 from the smaller estimate: 12 and 16.','12 + 16 = 28 and the difference is 4.']],
 ['A two-digit number has digits that add to 11. The tens digit is 3 more than the units digit. What is the number?',74,['47','56','65','74'],'Test digit pairs that add to 11.',['Digits are 7 and 4 because 7 + 4 = 11.','7 is 3 more than 4.','The number is 74.']],
 ['Three identical notebooks and a ₹10 pen cost ₹100. What is the price of one notebook?','₹30',['₹20','₹25','₹30','₹35'],'Remove the pen cost, then divide the rest equally.',['100 − 10 = 90.','90 ÷ 3 = ₹30.']],
 ['A number greater than 70 rounds to 70 to the nearest ten. Which could be the number?', '74',['64','65','74','86'],'Numbers from 65 to 74 round to 70.',['Check each choice.','74 is between 65 and 74.','It rounds to 70.']],
 ['A team scored 18, 22 and 25 points in three rounds. How many in the fourth round to average 22?',23,['21','22','23','24'],'Find the total needed for four rounds, then subtract the first three.',['Required total = 4 × 22 = 88.','Known total = 18 + 22 + 25 = 65.','88 − 65 = 23.']],
 ['A box holds 6 or 8 balls. A total of 26 balls are packed in 4 boxes. How many boxes hold 8 balls?',1,['0','1','2','3'],'Start with four boxes of 6, then see how many extra balls are needed.',['Four boxes of 6 hold 24.','There are 2 extra balls.','One box changed from 6 to 8.']],
 ['A number multiplied by itself is 144. What positive whole number is it?',12,['10','11','12','14'],'Test square numbers close to 144.',['12 × 12 = 144.','So the positive number is 12.']],
 ['A school buys 5 identical balls and a ₹40 pump for ₹540. What is one ball’s price?',100,['₹80','₹90','₹100','₹108'],'Subtract the pump price, then divide by 5.',['540 − 40 = 500.','500 ÷ 5 = ₹100.']]
];
trialItems.forEach((x,i)=>qs.push(make(`w5-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 6: solve an easier version first.
const simplerItems=[
 ['A pattern has 3, 6, 9, 12… tiles. If figure 20 follows the same rule, how many tiles does it have?',60,['40','57','60','63'],'Check the simple rule: figure number × 3.',['Figure 1 has 3.','So figure 20 has 20 × 3 = 60.']],
 ['A recipe for 4 people uses 300 g of rice. How much rice is needed for 8 people?','600 g',['450 g','500 g','600 g','900 g'],'First find the amount for one person, then double for 8.',['300 ÷ 4 = 75 g per person.','75 × 8 = 600 g.']],
 ['A map scale is 1 : 50,000. A 2 cm line represents how many kilometres?','1 km',['0.5 km','1 km','2 km','5 km'],'Work out the distance for 1 cm first.',['1 cm represents 50,000 cm.','50,000 cm = 0.5 km.','2 cm represents 1 km.']],
 ['A cyclist rides 12 km in 1 hour at a steady speed. How far in 3.5 hours?','42 km',['36 km','40 km','42 km','48 km'],'Find the distance for half an hour as well as whole hours.',['3 hours = 36 km.','Half an hour = 6 km.','Total = 42 km.']],
 ['A square has area 121 cm². What is its side length?','11 cm',['10 cm','11 cm','12 cm','22 cm'],'Think of a square number whose product is 121.',['11 × 11 = 121.','The side length is 11 cm.']],
 ['A bag contains red and blue counters in the ratio 2:3. There are 20 counters. How many are red?',8,['6','8','10','12'],'Start with the total number of ratio parts.',['2 + 3 = 5 parts.','20 ÷ 5 = 4 counters per part.','Red = 2 × 4 = 8.']],
 ['A phone plan costs ₹100 plus ₹5 per day. What is the cost for 10 days?','₹150',['₹105','₹125','₹150','₹500'],'Separate the fixed fee from the daily charge.',['Daily charge = 10 × 5 = ₹50.','Total = 100 + 50 = ₹150.']],
 ['A class read 2, 4, 6, 8 pages over four days. If the pattern continues, how many pages on day 10?',20,['16','18','20','22'],'Use the simple rule: add 2 each day.',['Day 1 has 2 pages.','Day 10 has 10 × 2 = 20 pages.']],
 ['A 1.5 litre bottle is filled using 250 mL cups. How many full cups does it hold?',6,['4','5','6','8'],'Convert litres to millilitres before dividing.',['1.5 L = 1500 mL.','1500 ÷ 250 = 6 cups.']],
 ['A shop gives ₹10 off every ₹100 spent. What discount applies to a ₹300 purchase?','₹30',['₹10','₹20','₹30','₹40'],'Use the ₹100 case three times.',['₹300 contains three groups of ₹100.','3 × ₹10 = ₹30 discount.']]
];
simplerItems.forEach((x,i)=>qs.push(make(`w6-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 7: make an organised list and avoid omissions.
const stepItems=[
 ['A café offers 3 sandwich fillings and 2 breads. What is the best way to find every possible sandwich combination?', 'Make an organised list',['Make an organised list','Guess one combination','Estimate the price','Work backwards'],'List each bread and pair it with every filling.',['Write the first bread and list all three fillings.','Repeat for the second bread.','There are 2 × 3 = 6 combinations.']],
 ['A lock uses two different digits chosen from 1, 2 and 3. Which strategy helps you find every possible code?', 'Make a systematic list',['Draw a scale diagram','Make a systematic list','Estimate','Work backwards'],'Keep the first digit fixed, then list the allowed second digits.',['Start with 1: 12 and 13.','Then 2: 21 and 23.','Then 3: 31 and 32.']],
 ['You need to test all possible pairs of numbers that add to 10. What makes a list systematic?', 'Use a consistent order',['Write pairs randomly','Use a consistent order','Repeat pairs','Skip pairs that look similar'],'A consistent order helps prevent missing or repeating pairs.',['Start with the smallest first number.','Increase it one at a time.','Stop when the pairs reverse.']],
 ['A spinner has 3 colours and a coin has 2 outcomes. How can you show all outcomes clearly?', 'Use a tree diagram',['Guess the most likely outcome','Use a tree diagram','Work backwards','Round the numbers'],'Each branch can show one colour and one coin outcome.',['Draw three first branches for the colours.','Add two coin branches to each colour.','The tree shows 6 outcomes.']],
 ['A class is choosing a captain and vice-captain from four students. Why should you record each ordered pair?', 'The roles are different',['The roles are identical','The roles are different','The numbers are too large','It avoids using a list'],'A and B is different from B and A when the roles differ.',['List each captain choice.','For each, list the other students as vice-captain.','Do not repeat an ordered pair.']],
 ['You are checking possible rectangles with perimeter 20 units and whole-number sides. What is a useful recording method?', 'A table of length and width pairs',['A random sketch','A number line only','A guess without checking','A table of length and width pairs'],'A table keeps each side-length pair organised.',['List possible lengths from 1 upward.','Calculate the matching width.','Stop when the pairs reverse.']],
 ['A menu has 2 starters, 4 mains and 2 desserts. Which representation can show all meal choices?', 'A tree diagram',['A single estimate','A number sentence without labels','A picture of one meal','A tree diagram'],'Branch once for each choice at each stage.',['Start with the 2 starters.','Branch to 4 mains, then 2 desserts.','There are 2 × 4 × 2 = 16 meals.']],
 ['Why is it useful to cross off a possibility after recording it?', 'To avoid counting it twice',['To make the list shorter at random','To change the conditions','To hide an answer','To avoid counting it twice'],'Marking recorded cases helps prevent repetition.',['Record a valid case.','Mark it as considered.','Move to the next untested case.']],
 ['A puzzle asks for all two-digit numbers made from 2, 5 and 8 without repeating digits. What should you do?', 'Organise by tens digit',['Choose only the largest number','Add the digits','Round each digit','Organise by tens digit'],'Grouping by the tens digit gives a complete list.',['Start with 2 in the tens place: 25, 28.','Then 5: 52, 58.','Then 8: 82, 85.']],
 ['You have listed 8 combinations, but the tree diagram shows 12 endpoints. What is the best next action?', 'Check the list for missing cases',['Assume the list is correct','Delete four branches','Change the question','Check the list for missing cases'],'Compare the two representations to find omitted outcomes.',['Count the tree endpoints.','Match each endpoint to a listed case.','Add any missing combinations.']]
];
stepItems.forEach((x,i)=>qs.push(make(`w7-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 8: eliminate possibilities using clues.
const eliminateItems=[
 ['A number is even, greater than 20 and less than 26, and is also divisible by 3. Which option fits?',24,['21','22','24','27'],'Remove odd numbers and values outside the range.',['The even numbers in the range are 22 and 24.','Of these, 24 is divisible by 3 because 2 + 4 = 6.','So 24 fits all clues.']],
 ['A two-digit number is a multiple of 5 and greater than 60 but less than 70. Which is possible?',65,['62','64','65','68'],'A multiple of 5 ends in 0 or 5.',['Only 65 is between 60 and 70 and ends in 5.']],
 ['A triangle has sides 5 cm, 5 cm and 8 cm. What type is it?', 'Isosceles',['Equilateral','Isosceles','Scalene','Right-angled'],'Two sides are equal.',['Two sides measure 5 cm.','A triangle with two equal sides is isosceles.']],
 ['A number is divisible by 3. Which option could it be?', '123',['124','125','123','127'],'Add the digits; a multiple of 3 has a digit sum divisible by 3.',['1 + 2 + 3 = 6.','6 is divisible by 3, so 123 works.']],
 ['A shape has four equal sides but its angles are not right angles. Which could it be?', 'Rhombus',['Rectangle','Rhombus','Trapezium','Pentagon'],'Look for a quadrilateral with four equal sides but not necessarily right angles.',['A rhombus has four equal sides.','Its angles do not have to be 90°.']],
 ['A number is between 30 and 40 and is divisible by both 2 and 3. Which is it?',36,['32','34','36','38'],'A number divisible by 2 is even; divisibility by 3 uses the digit sum.',['36 is even.','3 + 6 = 9, divisible by 3.']],
 ['A rectangle has area 48 cm². Which pair could be its whole-number side lengths?', '6 cm and 8 cm',['5 cm and 9 cm','6 cm and 8 cm','7 cm and 7 cm','4 cm and 10 cm'],'Multiply each pair and check which product is 48.',['6 × 8 = 48.','The other listed products are not 48.']],
 ['A class has fewer than 30 students. They can line up in rows of 4 with no one left over. Which total is possible?',24,['22','23','24','26'],'Look for a multiple of 4 below 30.',['24 ÷ 4 = 6 with no remainder.']],
 ['A two-digit number uses the digits 4 and 8. It is divisible by 16. Which number is possible?',48,['84','48','44','88'],'Test each option by dividing it by 16.',['48 ÷ 16 = 3.','The other options are not whole-number multiples of 16.']],
 ['A quadrilateral has exactly one pair of parallel sides. What is it called?', 'Trapezium',['Square','Rectangle','Trapezium','Rhombus'],'Eliminate shapes with two pairs of parallel sides.',['A trapezium has one pair of parallel sides.','A rectangle, square and rhombus each have two pairs.']]
];
eliminateItems.forEach((x,i)=>qs.push(make(`w8-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 9: estimate then verify.
const estimateItems=[
 ['Estimate 49 × 21 by rounding to the nearest ten. What is the estimate?','1,000',['900','1,000','1,100','1,200'],'Round 49 to 50 and 21 to 20.',['50 × 20 = 1000.']],
 ['A 198 km journey takes about 4 hours. Which is a sensible average speed estimate?','50 km/h',['25 km/h','40 km/h','50 km/h','100 km/h'],'Use 200 ÷ 4 as a quick estimate.',['200 ÷ 4 = 50.','About 50 km/h is reasonable.']],
 ['A bill is ₹498 and you pay ₹500. About how much change should you expect?','₹2',['₹1','₹2','₹10','₹20'],'Round ₹498 to ₹500, then compare with the payment.',['500 − 498 = ₹2.']],
 ['Estimate 302 ÷ 6 using a nearby easy number. What is the closest estimate?',50,['40','45','50','60'],'Use 300 ÷ 6.',['300 ÷ 6 = 50.','302 ÷ 6 is just over 50.']],
 ['A 2.1 m ribbon is cut into 7 equal pieces. About how long is each piece?','0.3 m',['0.03 m','0.3 m','3 m','30 m'],'2.1 ÷ 7 is close to 2.1 ÷ 7 exactly.',['7 × 0.3 = 2.1.','Each piece is 0.3 m.']],
 ['A shop sells 19 items for ₹51 each. Estimate the total by rounding. Which is closest?','₹1,000',['₹800','₹900','₹1,000','₹1,200'],'Round 19 to 20 and 51 to 50.',['20 × 50 = ₹1,000.']],
 ['A student says 3/4 of 80 is 20. Is this reasonable?', 'No, it should be 60',['Yes, 20 is correct','No, it should be 40','No, it should be 60','No, it should be 75'],'One quarter of 80 is 20, so three quarters is three times that.',['80 ÷ 4 = 20.','3 × 20 = 60.','The estimate 20 is too small.']],
 ['A rectangle is 19.8 cm by 5.1 cm. What is a good estimate for its area?','100 cm²',['50 cm²','75 cm²','100 cm²','150 cm²'],'Round to 20 cm by 5 cm.',['20 × 5 = 100 cm².']],
 ['A runner covers 5 km in 24 minutes. About how many minutes per kilometre?','5 min',['4 min','5 min','6 min','8 min'],'Use 25 ÷ 5 as a nearby calculation.',['25 minutes ÷ 5 km = 5 minutes per km.','24 ÷ 5 = 4.8, close to 5.']],
 ['A calculation gives 7,800 for 79 × 98. Is this reasonable?', 'Yes, because 80 × 100 is about 8,000',['No, it should be about 800','Yes, because 80 × 100 is about 8,000','No, it should be about 80,000','No, it should be about 7,000'],'Estimate 79 × 98 using 80 × 100.',['80 × 100 = 8000.','7800 is close to 8000.','The result is reasonable.']]
];
estimateItems.forEach((x,i)=>qs.push(make(`w9-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
// World 10: select and justify the most useful heuristic.
const mixedItems=[
 ['A problem describes the position of several paths in a park. Which heuristic is most helpful first?', 'Draw a labelled diagram',['Draw a labelled diagram','Work backwards','Estimate the answer','Make an unrelated list'],'A sketch can show positions, connections and distances.',['Represent the paths with lines.','Label the known distances and places.','Use the model to decide what information is needed.']],
 ['A sequence grows in a regular way, but the next few terms are not obvious. What should you do?', 'Look for a pattern',['Guess without checking','Look for a pattern','Eliminate the units','Draw a random picture'],'Compare how the terms change.',['Write the known terms in order.','Check differences or ratios.','State a rule and test it.']],
 ['A machine changes an input number using two operations. You know the output and need the input. Which heuristic fits best?', 'Work backwards',['Make an organised list','Work backwards','Estimate the area','Draw a map'],'Undo the operations in reverse order.',['Start from the output.','Undo the final operation.','Continue until the input is found.']],
 ['A number puzzle has a condition that can be tested with possible values. Which strategy is useful?', 'Guess, check and improve',['Copy the first number','Guess, check and improve','Ignore the conditions','Use a scale drawing'],'A trial is useful when you check it against every condition.',['Choose a sensible trial.','Check each clue.','Adjust the value and try again.']],
 ['A geometry problem describes a shape that is difficult to picture from words. What should you try?', 'Draw and label a diagram',['Work backwards immediately','Estimate without a model','List unrelated numbers','Draw and label a diagram'],'A labelled sketch makes the relationships visible.',['Sketch the shape.','Add the known lengths and angles.','Mark what the question asks you to find.']],
 ['You need to find every possible arrangement, and order matters. Which heuristic is best?', 'Use a tree diagram or systematic list',['Round all values','Work backwards','Estimate the average','Use a tree diagram or systematic list'],'A tree or ordered list can show each possibility once.',['Choose a consistent starting point.','Record each branch or case.','Check that no valid case is missing.']],
 ['A calculation produces a very large answer for a small object. What should you do?', 'Estimate and check reasonableness',['Accept it immediately','Change the units randomly','Ignore the context','Estimate and check reasonableness'],'An estimate can reveal whether the result is plausible.',['Round the values to friendly numbers.','Make a quick estimate.','Compare the exact result with the estimate and context.']],
 ['A puzzle feels too complicated with the given numbers. What can help you understand its structure?', 'Solve a simpler related case',['Skip the problem','Add more conditions','Choose an answer randomly','Solve a simpler related case'],'Smaller numbers can reveal the same relationship more clearly.',['Replace the numbers with easier values.','Notice the relationship or pattern.','Apply the insight to the original problem.']],
 ['Several answer choices are possible, but each must satisfy three clues. What should you do?', 'Eliminate choices that break a clue',['Choose the longest option','Use only the first clue','Ignore the other clues','Eliminate choices that break a clue'],'Every remaining choice must satisfy all conditions.',['Test each option against the first clue.','Remove failures and test the rest.','Check the final option against every clue.']],
 ['You are unsure whether to use a diagram, table or guess-check method. What is the best first step?', 'Identify what the problem gives and asks',['Choose the most colourful method','Start calculating immediately','Use every heuristic at once','Identify what the problem gives and asks'],'The goal and available information guide the strategy choice.',['State the unknown.','List the useful facts and relationships.','Choose the representation that makes those facts easiest to use.']]
];
mixedItems.forEach((x,i)=>qs.push(make(`w10-q${i+1}`,x[0],x[1],x[2],x[3],x[4])));
export const QUESTION_BANK=WORLDS.map((_,wi)=>qs.slice(wi*10,(wi+1)*10));
export const getQuestion=(worldIndex,questionIndex)=>QUESTION_BANK[worldIndex]?.[questionIndex];
