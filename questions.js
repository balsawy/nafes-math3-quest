/* =========================================================
   Nafes Math Quest – Grade 3 question bank
   15 "Not covered" objectives from the Nafes alignment plan.
   Each question: id, q (text), v (optional picture HTML),
   c (choices), a (index of the correct choice), h (hint), e (explanation)
   The game shuffles the choices, so the order here does not matter.
   IMPORTANT: if you change a question, also update Code.gs
   (run build-key.js or edit QKEY by hand).
   ========================================================= */
window.QUEST_DATA = {
  worlds: [
    { id: "W1", name: "Number Island", icon: "🏝️", color: "#ff8a3d", domain: "1- Numbers and Operations" },
    { id: "W2", name: "Pattern Forest", icon: "🌳", color: "#2fbf71", domain: "2- Algebra and Analysis" },
    { id: "W3", name: "Shape Castle", icon: "🏰", color: "#7c5cff", domain: "3- Geometry (Shapes)" },
    { id: "W4", name: "Measure Market", icon: "🛒", color: "#1fa7e0", domain: "3- Geometry and Measurement" }
  ],
  objectives: [
    { id: "NO1", world: "W1", title: "Read & write 4-digit numbers", outcome: "Reading and writing numbers up to four digits in standard, verbal and expanded forms." },
    { id: "NO2", world: "W1", title: "Compare & order numbers", outcome: "Comparing and ordering numbers up to four digits using symbols (>, <, =) in ascending and descending order." },
    { id: "PA1", world: "W2", title: "Repeating patterns", outcome: "Identifying and describing simple repeating patterns in sequences of numbers or objects based on a given rule." },
    { id: "PA2", world: "W2", title: "Color, size & direction patterns", outcome: "Describing non-numerical patterns by using up to three properties (color, size, shape, and direction), expanding the patterns, and completing missing elements." },
    { id: "PA3", world: "W2", title: "Growing number patterns", outcome: "Describing growing number patterns whose base involves a single arithmetic operation (addition, subtraction, or multiplication), expanding the patterns, and completing missing elements." },
    { id: "PA4", world: "W2", title: "Growing shape patterns", outcome: "Describing growing geometric patterns (increasing or decreasing by a fixed amount), expanding the patterns, and completing missing elements." },
    { id: "AL1", world: "W2", title: "Addition & subtraction partners", outcome: "Recognizing and utilizing the relation between addition and subtraction to find results within three places, verifying their results, and writing subtraction facts." },
    { id: "GE1", world: "W3", title: "Lines of symmetry", outcome: "Describing symmetry of shapes, identifying and drawing line of symmetry on shapes, drawings and images." },
    { id: "GE2", world: "W3", title: "3D shapes", outcome: "Recognizing and classifying three-dimensional geometric shapes (cubes, spheres, cones, cylinders, pyramids, cuboids) and comparing them based on their properties." },
    { id: "GE3", world: "W3", title: "Build & split shapes", outcome: "Creating new geometric shapes (two-dimensional or three-dimensional) by combining or separating existing shapes into simpler forms." },
    { id: "ME1", world: "W4", title: "Length units", outcome: "Describing lengths, estimating, comparing and arranging them, and choosing appropriate metric units (millimeter, centimeter, meter, and kilometer) to measure lengths." },
    { id: "MO1", world: "W4", title: "Coins & banknotes", outcome: "Distinguishing the types of coins and banknotes and using them to count amounts within 9999 riyals." },
    { id: "MO2", world: "W4", title: "Show money amounts", outcome: "Representing amounts up to 9999 riyals using money categories in a variety of ways, and comparing them." },
    { id: "MO3", world: "W4", title: "Money problems", outcome: "Solving mathematical problems that include financial applications on money within 9999 riyals and explaining their solution." },
    { id: "TI1", world: "W4", title: "Units of time", outcome: "Selecting the suitable units of time (seconds, minutes, hours) to estimate the duration of an event." }
  ],
  questions: {
    NO1: [
      { id: "NO1-1", q: "Which number is three thousand, four hundred six?", c: ["3,406", "3,460", "346", "3,046"], a: 0, h: "Thousands: 3, hundreds: 4, tens: 0, ones: 6.", e: "3 thousands, 4 hundreds, 0 tens and 6 ones make 3,406." },
      { id: "NO1-2", q: "What is 5,000 + 200 + 70 + 9 in standard form?", c: ["5,279", "5,297", "52,079", "5,729"], a: 0, h: "Put each part in its place: thousands, hundreds, tens, ones.", e: "5 thousands, 2 hundreds, 7 tens, 9 ones = 5,279." },
      { id: "NO1-3", q: "How do you write 7,025 in words?", c: ["seven thousand, twenty-five", "seven thousand, two hundred five", "seven hundred twenty-five", "seventy thousand, twenty-five"], a: 0, h: "There are 0 hundreds in 7,025.", e: "7,025 has 7 thousands, 0 hundreds and 25, so it is seven thousand, twenty-five." },
      { id: "NO1-4", q: "What is the value of the digit 8 in 4,836?", c: ["800", "8", "80", "8,000"], a: 0, h: "Which place is the 8 in? Count from the right: ones, tens, hundreds…", e: "The 8 is in the hundreds place, so its value is 800." },
      { id: "NO1-5", q: "Which is the expanded form of 6,104?", c: ["6,000 + 100 + 4", "6,000 + 100 + 40", "600 + 10 + 4", "6,000 + 1,000 + 4"], a: 0, h: "6,104 has 0 tens.", e: "6,104 = 6 thousands + 1 hundred + 0 tens + 4 ones = 6,000 + 100 + 4." }
    ],
    NO2: [
      { id: "NO2-1", q: "Which symbol makes this true?  4,529 ◻ 4,592", c: ["<", ">", "="], a: 0, h: "Thousands and hundreds are the same. Compare the tens.", e: "The tens digits are 2 and 9. 2 < 9, so 4,529 < 4,592." },
      { id: "NO2-2", q: "Which number is the greatest?", c: ["3,870", "3,807", "3,078", "3,708"], a: 0, h: "All have 3 thousands. Look for the most hundreds, then tens.", e: "3,870 and 3,807 both have 8 hundreds; 3,870 has 7 tens, so it is the greatest." },
      { id: "NO2-3", q: "Order from least to greatest: 2,410  2,140  2,401", c: ["2,140 , 2,401 , 2,410", "2,410 , 2,401 , 2,140", "2,401 , 2,140 , 2,410", "2,140 , 2,410 , 2,401"], a: 0, h: "Least means smallest first. Compare the hundreds digits.", e: "2,140 has 1 hundred (smallest). 2,401 < 2,410 because 0 tens < 1 ten." },
      { id: "NO2-4", q: "Which number is less than 6,050?", c: ["6,005", "6,500", "6,055", "6,150"], a: 0, h: "Compare the tens digit with 5.", e: "6,005 has 0 tens and 6,050 has 5 tens, so 6,005 < 6,050." },
      { id: "NO2-5", q: "Order from greatest to least: 9,312  9,231  9,321", c: ["9,321 , 9,312 , 9,231", "9,231 , 9,312 , 9,321", "9,312 , 9,321 , 9,231", "9,321 , 9,231 , 9,312"], a: 0, h: "Greatest first. Compare hundreds, then tens.", e: "9,321 > 9,312 (2 tens > 1 ten), and both are greater than 9,231 (3 hundreds > 2 hundreds)." }
    ],
    PA1: [
      { id: "PA1-1", q: "What comes next?", v: "<div class='seq'>🔴 🔵 🔵 🔴 🔵 🔵 🔴 <b>?</b></div>", c: ["🔵", "🔴", "🟢", "🟡"], a: 0, h: "The part that repeats is red, blue, blue.", e: "The core is 🔴 🔵 🔵. After 🔴 comes 🔵." },
      { id: "PA1-2", q: "What comes next?  2, 5, 2, 5, 2, ?", c: ["5", "2", "7", "8"], a: 0, h: "Two numbers take turns.", e: "The pattern repeats 2, 5. After 2 comes 5." },
      { id: "PA1-3", q: "What comes next?", v: "<div class='seq'>▲ ■ ● ▲ ■ ● ▲ ■ <b>?</b></div>", c: ["●", "▲", "■", "◆"], a: 0, h: "The core has three shapes.", e: "The core is ▲ ■ ●. After ■ comes ●." },
      { id: "PA1-4", q: "What is the repeating part (core) of this pattern?  A B B A B B A B B", c: ["A B B", "A B", "A A B", "B B"], a: 0, h: "Find the smallest group that repeats from the start.", e: "The group A B B repeats three times." },
      { id: "PA1-5", q: "In the pattern 1, 3, 4, 1, 3, 4, 1, 3, 4, … what is the 10th number?", c: ["1", "3", "4", "10"], a: 0, h: "The core has 3 numbers. 1 is at places 1, 4, 7, …", e: "1 is at places 1, 4, 7 and 10, so the 10th number is 1." }
    ],
    PA2: [
      { id: "PA2-1", q: "What comes next?", v: "<div class='seq'>⬆️ ➡️ ⬇️ ⬅️ ⬆️ ➡️ <b>?</b></div>", c: ["⬇️", "⬆️", "⬅️", "➡️"], a: 0, h: "The arrow turns the same way each time.", e: "The arrow turns a quarter turn each step: up, right, down, left. After right comes down." },
      { id: "PA2-2", q: "What comes next?", v: "<div class='seq'><span class='big'>⭐</span> <span class='sm'>⭐</span> <span class='sm'>⭐</span> <span class='big'>⭐</span> <span class='sm'>⭐</span> <span class='sm'>⭐</span> <b>?</b></div>", c: ["a big star", "a small star", "a big moon", "a small moon"], a: 0, h: "Look at the sizes: big, small, small…", e: "The core is big, small, small. After two small stars comes a big star." },
      { id: "PA2-3", q: "What comes next?", v: "<div class='seq'>🟥 🔵 🟥 🔵 🟥 🔵 <b>?</b></div>", c: ["red square 🟥", "blue circle 🔵", "red circle 🔴", "blue square 🟦"], a: 0, h: "Both the color and the shape change.", e: "The core is red square, blue circle. After a blue circle comes a red square." },
      { id: "PA2-4", q: "Which one is missing?", v: "<div class='seq'>🟥 <b>?</b> 🟨 🟥 🟦 🟨 🟥 🟦 🟨</div>", c: ["🟦", "🟥", "🟨", "🟩"], a: 0, h: "Look at the rest of the pattern: red, blue, yellow.", e: "The core is 🟥 🟦 🟨, so blue is missing." },
      { id: "PA2-5", q: "Which property changes in this pattern?", v: "<div class='seq'><span class='sm'>🔺</span> <span class='big'>🔺</span> <span class='sm'>🔺</span> <span class='big'>🔺</span> <span class='sm'>🔺</span> <span class='big'>🔺</span></div>", c: ["size", "color", "shape", "direction"], a: 0, h: "All are red triangles pointing up.", e: "Only the size changes: small, big, small, big." }
    ],
    PA3: [
      { id: "PA3-1", q: "What comes next?  5, 10, 15, 20, ?", c: ["25", "21", "30", "40"], a: 0, h: "How much is added each time?", e: "The rule is add 5. 20 + 5 = 25." },
      { id: "PA3-2", q: "What comes next?  3, 6, 12, 24, ?", c: ["48", "27", "30", "36"], a: 0, h: "Each number is double the one before.", e: "The rule is multiply by 2. 24 × 2 = 48." },
      { id: "PA3-3", q: "What comes next?  50, 45, 40, 35, ?", c: ["30", "40", "25", "31"], a: 0, h: "The numbers get smaller by the same amount.", e: "The rule is subtract 5. 35 − 5 = 30." },
      { id: "PA3-4", q: "What is the rule?  4, 7, 10, 13, 16", c: ["Add 3", "Add 4", "Multiply by 2", "Subtract 3"], a: 0, h: "Find the difference between two numbers next to each other.", e: "7 − 4 = 3, 10 − 7 = 3, … so the rule is add 3." },
      { id: "PA3-5", q: "Find the missing number:  2, 6, ?, 14, 18", c: ["10", "8", "12", "9"], a: 0, h: "Find the rule from 14 to 18.", e: "The rule is add 4. 6 + 4 = 10, and 10 + 4 = 14." }
    ],
    PA4: [
      { id: "PA4-1", q: "How many squares will Step 4 have?", v: "<div class='steps'><div><i>Step 1</i>🟦</div><div><i>Step 2</i>🟦🟦🟦</div><div><i>Step 3</i>🟦🟦🟦🟦🟦</div></div>", c: ["7", "6", "8", "9"], a: 0, h: "How many squares are added each step?", e: "2 squares are added each step: 1, 3, 5, 7." },
      { id: "PA4-2", q: "How many triangles will Step 4 have?", v: "<div class='steps'><div><i>Step 1</i>🔺🔺</div><div><i>Step 2</i>🔺🔺🔺🔺</div><div><i>Step 3</i>🔺🔺🔺🔺🔺🔺</div></div>", c: ["8", "7", "10", "12"], a: 0, h: "Count the triangles in each step: 2, 4, 6…", e: "2 triangles are added each step: 2, 4, 6, 8." },
      { id: "PA4-3", q: "How many dots will Step 4 have?", v: "<div class='steps'><div><i>Step 1</i>⚫⚫⚫⚫⚫<br>⚫⚫⚫⚫⚫</div><div><i>Step 2</i>⚫⚫⚫⚫<br>⚫⚫⚫⚫</div><div><i>Step 3</i>⚫⚫⚫<br>⚫⚫⚫</div></div>", c: ["4", "5", "2", "6"], a: 0, h: "The dots get fewer by the same amount: 10, 8, 6…", e: "2 dots are taken away each step: 10, 8, 6, 4." },
      { id: "PA4-4", q: "A tower pattern has 3, 6 and 9 blocks in Steps 1, 2 and 3. How many blocks are in Step 5?", c: ["15", "12", "18", "11"], a: 0, h: "3 blocks are added each step. Keep going to Step 5.", e: "3, 6, 9, 12, 15. Step 5 has 15 blocks." },
      { id: "PA4-5", q: "Which step is missing?", v: "<div class='steps'><div><i>Step 1</i>🌸🌸</div><div><i>Step 2</i>🌸🌸🌸🌸🌸</div><div><i>Step 3</i><b>?</b></div><div><i>Step 4</i>11 flowers</div></div>", c: ["8 flowers", "7 flowers", "9 flowers", "10 flowers"], a: 0, h: "From 2 to 5 is how many more?", e: "3 flowers are added each step: 2, 5, 8, 11." }
    ],
    AL1: [
      { id: "AL1-1", q: "245 + 132 = 377. Which subtraction fact is related?", c: ["377 − 132 = 245", "377 + 132 = 509", "245 − 132 = 113", "132 + 245 = 377"], a: 0, h: "A related subtraction starts with the total.", e: "Take one part away from the total: 377 − 132 = 245." },
      { id: "AL1-2", q: "Which addition can check 563 − 218 = 345?", c: ["345 + 218 = 563", "563 + 218 = 781", "345 − 218 = 127", "563 + 345 = 908"], a: 0, h: "Add the answer to the number you took away.", e: "345 + 218 = 563, so the subtraction is correct." },
      { id: "AL1-3", q: "Find the missing number:  ◻ + 156 = 400", c: ["244", "256", "344", "556"], a: 0, h: "Use subtraction: 400 − 156.", e: "400 − 156 = 244, and 244 + 156 = 400." },
      { id: "AL1-4", q: "Which fact does NOT belong to the fact family of 80, 120 and 200?", c: ["120 − 80 = 40", "200 − 80 = 120", "80 + 120 = 200", "200 − 120 = 80"], a: 0, h: "Every fact in the family uses all three numbers.", e: "120 − 80 = 40 uses 40, which is not in the family." },
      { id: "AL1-5", q: "Sara wrote 704 − 359 = 355. She checks: 355 + 359 = 714. What should she decide?", c: ["Her answer is wrong; it should be 345", "Her answer is correct", "Her answer is wrong; it should be 365", "Her answer is wrong; it should be 714"], a: 0, h: "The check should give back 704.", e: "355 + 359 = 714, not 704, so 355 is wrong. 345 + 359 = 704, so the answer is 345." }
    ],
    GE1: [
      { id: "GE1-1", q: "Which letter has a line of symmetry?", c: ["A", "F", "G", "J"], a: 0, h: "Can you fold the letter so both halves match?", e: "A can be folded down the middle and both halves match." },
      { id: "GE1-2", q: "How many lines of symmetry does a square have?", c: ["4", "2", "1", "0"], a: 0, h: "Fold across the middle both ways, and along both diagonals.", e: "A square has 4 lines of symmetry: 2 through the middles of the sides and 2 diagonals." },
      { id: "GE1-3", q: "Which letter has NO line of symmetry?", c: ["F", "H", "M", "T"], a: 0, h: "Try folding each letter in your mind.", e: "H, M and T can be folded so halves match. F cannot." },
      { id: "GE1-4", q: "How many lines of symmetry does a rectangle that is not a square have?", c: ["2", "4", "1", "0"], a: 0, h: "Diagonal folds do not work for a long rectangle.", e: "A rectangle has 2 lines of symmetry: one across and one down the middle." },
      { id: "GE1-5", q: "Is the dashed line a line of symmetry?", v: "<svg viewBox='0 0 220 130' width='220'><rect x='20' y='15' width='180' height='100' rx='4' fill='#ffd166' stroke='#7a4b00' stroke-width='3'/><line x1='20' y1='115' x2='200' y2='15' stroke='#d62828' stroke-width='4' stroke-dasharray='10 7'/></svg>", c: ["No", "Yes"], a: 0, h: "Fold the rectangle along the dashed line in your mind. Do the corners meet?", e: "Folding a long rectangle along its diagonal does not make the halves match, so it is not a line of symmetry." }
    ],
    GE2: [
      { id: "GE2-1", q: "Which 3D shape looks like a ball?", v: "<div class='seq'>⚽</div>", c: ["sphere", "cylinder", "cone", "cube"], a: 0, h: "It is round everywhere and has no flat faces.", e: "A ball is a sphere: it has one curved surface and no edges." },
      { id: "GE2-2", q: "How many faces does a cube have?", v: "<div class='seq'>🎲</div>", c: ["6", "4", "8", "12"], a: 0, h: "Think of a dice: top, bottom and four sides.", e: "A cube has 6 square faces." },
      { id: "GE2-3", q: "A juice can is shaped like a …", v: "<div class='seq'>🥫</div>", c: ["cylinder", "cuboid", "cone", "pyramid"], a: 0, h: "It has two flat circles and one curved surface.", e: "A can has 2 circle faces and a curved surface, so it is a cylinder." },
      { id: "GE2-4", q: "Which shape has 1 flat face, 1 curved surface and 1 vertex (point)?", c: ["cone", "cylinder", "sphere", "cuboid"], a: 0, h: "Think of a party hat.", e: "A cone has a circle face, a curved surface and one point at the top." },
      { id: "GE2-5", q: "A tissue box has 6 rectangle faces. What shape is it?", c: ["cuboid", "cube", "square pyramid", "cylinder"], a: 0, h: "A cube has 6 square faces. This box is longer than it is tall.", e: "A shape with 6 rectangle faces is a cuboid (rectangular prism)." }
    ],
    GE3: [
      { id: "GE3-1", q: "Which shape do you make by putting two equal squares side by side?", v: "<div class='seq'>🟧🟧</div>", c: ["rectangle", "triangle", "circle", "hexagon"], a: 0, h: "It has 4 sides and 4 square corners, but it is longer.", e: "Two squares side by side make a rectangle." },
      { id: "GE3-2", q: "Lines from the center of a regular hexagon to each corner split it into how many equal triangles?", v: "<svg viewBox='0 0 120 110' width='130'><polygon points='30,5 90,5 118,55 90,105 30,105 2,55' fill='#bde0fe' stroke='#1d3557' stroke-width='3'/><g stroke='#1d3557' stroke-width='2'><line x1='60' y1='55' x2='30' y2='5'/><line x1='60' y1='55' x2='90' y2='5'/><line x1='60' y1='55' x2='118' y2='55'/><line x1='60' y1='55' x2='90' y2='105'/><line x1='60' y1='55' x2='30' y2='105'/><line x1='60' y1='55' x2='2' y2='55'/></g></svg>", c: ["6", "4", "3", "8"], a: 0, h: "Count the triangles in the picture.", e: "A hexagon has 6 corners, so the lines make 6 equal triangles." },
      { id: "GE3-3", q: "If you cut a rectangle along its diagonal, you get two …", c: ["triangles", "squares", "circles", "rectangles"], a: 0, h: "A diagonal goes from one corner to the opposite corner.", e: "Cutting along a diagonal gives two triangles." },
      { id: "GE3-4", q: "An ice cream cone is made of which two shapes?", v: "<div class='seq'>🍦</div>", c: ["a cone and half a sphere", "a cube and a cylinder", "a pyramid and a cube", "a cylinder and a cuboid"], a: 0, h: "The bottom comes to a point; the top is round.", e: "The cone holds a round scoop that looks like half a sphere." },
      { id: "GE3-5", q: "How many small squares make a big square that is 2 squares wide and 2 squares tall?", v: "<div class='seq'>🟩🟩<br>🟩🟩</div>", c: ["4", "2", "6", "8"], a: 0, h: "2 rows with 2 squares in each row.", e: "2 rows × 2 squares = 4 small squares." }
    ],
    ME1: [
      { id: "ME1-1", q: "Which unit is best to measure the length of a pencil?", v: "<div class='seq'>✏️</div>", c: ["centimeter", "kilometer", "meter", "millimeter"], a: 0, h: "A pencil is about as long as your hand.", e: "A pencil is about 15–20 centimeters long." },
      { id: "ME1-2", q: "Which unit is best to measure the distance from Taif to Makkah?", c: ["kilometer", "meter", "centimeter", "millimeter"], a: 0, h: "It is a long trip by car.", e: "Long distances between cities are measured in kilometers." },
      { id: "ME1-3", q: "Which is the best estimate for the height of a classroom door?", v: "<div class='seq'>🚪</div>", c: ["2 meters", "2 centimeters", "2 kilometers", "2 millimeters"], a: 0, h: "A door is a little taller than a grown-up.", e: "A door is about 2 meters tall." },
      { id: "ME1-4", q: "Which unit is best to measure the thickness of a coin?", c: ["millimeter", "centimeter", "meter", "kilometer"], a: 0, h: "A coin is very thin.", e: "Very small lengths are measured in millimeters." },
      { id: "ME1-5", q: "Order from shortest to longest:  1 m,  1 km,  1 cm", c: ["1 cm, 1 m, 1 km", "1 km, 1 m, 1 cm", "1 m, 1 cm, 1 km", "1 cm, 1 km, 1 m"], a: 0, h: "100 cm = 1 m and 1,000 m = 1 km.", e: "1 cm is the shortest, then 1 m (100 cm), then 1 km (1,000 m)." }
    ],
    MO1: [
      { id: "MO1-1", q: "How much money is this?", v: "<div class='money'><span class='note n100'>100</span><span class='note n50'>50</span><span class='note n10'>10</span></div>", c: ["160 riyals", "150 riyals", "165 riyals", "110 riyals"], a: 0, h: "Add the notes: 100 + 50 + 10.", e: "100 + 50 + 10 = 160 riyals." },
      { id: "MO1-2", q: "Which of these is a coin, not a banknote?", c: ["2 riyals", "50 riyals", "100 riyals", "500 riyals"], a: 0, h: "Coins are for small amounts.", e: "In Saudi Arabia, 1 and 2 riyals come as coins. 50, 100 and 500 riyals are banknotes." },
      { id: "MO1-3", q: "How much money is this?", v: "<div class='money'><span class='note n500'>500</span><span class='note n500'>500</span><span class='note n100'>100</span><span class='note n5'>5</span><span class='coin'>1</span></div>", c: ["1,106 riyals", "1,160 riyals", "1,006 riyals", "1,105 riyals"], a: 0, h: "Start with the biggest notes: 500 + 500 = 1,000.", e: "1,000 + 100 + 5 + 1 = 1,106 riyals." },
      { id: "MO1-4", q: "How many 10-riyal notes make 100 riyals?", c: ["10", "5", "100", "20"], a: 0, h: "Count by tens to 100.", e: "10, 20, 30, … 100 is ten notes." },
      { id: "MO1-5", q: "Ali has 3 notes of 500 riyals and 4 notes of 100 riyals. How much does he have?", c: ["1,900 riyals", "1,540 riyals", "700 riyals", "1,700 riyals"], a: 0, h: "3 × 500 = 1,500 and 4 × 100 = 400.", e: "1,500 + 400 = 1,900 riyals." }
    ],
    MO2: [
      { id: "MO2-1", q: "Which shows 250 riyals?", c: ["two 100-riyal notes and one 50-riyal note", "two 100-riyal notes and five 1-riyal coins", "one 100-riyal note and one 50-riyal note", "two 100-riyal notes and one 10-riyal note"], a: 0, h: "Add each group of money.", e: "100 + 100 + 50 = 250 riyals." },
      { id: "MO2-2", q: "Which is the MOST money?", c: ["3 notes of 100 riyals", "5 notes of 50 riyals", "20 notes of 10 riyals", "1 note of 100 riyals and 2 notes of 50 riyals"], a: 0, h: "Find the total of each: 300, 250, 200, 200.", e: "3 × 100 = 300 riyals is the most." },
      { id: "MO2-3", q: "What is the fewest number of notes that make 600 riyals?", c: ["2", "3", "4", "6"], a: 0, h: "Use the biggest note first.", e: "One 500-riyal note and one 100-riyal note = 600 riyals, only 2 notes." },
      { id: "MO2-4", q: "Which way shows 1,020 riyals?", c: ["two 500-riyal notes and two 10-riyal notes", "one 500-riyal note and two 10-riyal notes", "two 500-riyal notes and two 1-riyal coins", "ten 100-riyal notes and two 1-riyal coins"], a: 0, h: "1,020 = 1,000 + 20.", e: "500 + 500 = 1,000 and 10 + 10 = 20, so 1,020 riyals." },
      { id: "MO2-5", q: "Ahmed has 3 notes of 50 riyals. Khalid has 1 note of 100 riyals and 4 notes of 10 riyals. Who has more money?", c: ["Ahmed, by 10 riyals", "Khalid, by 10 riyals", "They have the same", "Khalid, by 50 riyals"], a: 0, h: "Ahmed: 50 + 50 + 50. Khalid: 100 + 40.", e: "Ahmed has 150 riyals and Khalid has 140 riyals, so Ahmed has 10 riyals more." }
    ],
    MO3: [
      { id: "MO3-1", q: "A bag costs 85 riyals and shoes cost 120 riyals. How much do they cost together?", c: ["205 riyals", "195 riyals", "215 riyals", "35 riyals"], a: 0, h: "Together means add.", e: "85 + 120 = 205 riyals." },
      { id: "MO3-2", q: "Noura had 500 riyals. She bought a bike for 375 riyals. How much money is left?", c: ["125 riyals", "135 riyals", "875 riyals", "225 riyals"], a: 0, h: "Left means subtract: 500 − 375.", e: "500 − 375 = 125 riyals." },
      { id: "MO3-3", q: "One book costs 15 riyals. How much do 4 books cost?", c: ["60 riyals", "19 riyals", "45 riyals", "50 riyals"], a: 0, h: "4 groups of 15.", e: "15 + 15 + 15 + 15 = 60 riyals, or 4 × 15 = 60." },
      { id: "MO3-4", q: "Faisal saves 10 riyals every week. How many weeks does he need to save 90 riyals?", c: ["9 weeks", "10 weeks", "8 weeks", "80 weeks"], a: 0, h: "How many tens are in 90?", e: "90 ÷ 10 = 9 weeks." },
      { id: "MO3-5", q: "You buy a toy for 45 riyals and a game for 30 riyals. You pay with a 100-riyal note. How much change do you get?", c: ["25 riyals", "75 riyals", "35 riyals", "55 riyals"], a: 0, h: "First find the total, then subtract it from 100.", e: "45 + 30 = 75 riyals. 100 − 75 = 25 riyals change." }
    ],
    TI1: [
      { id: "TI1-1", q: "Which unit should you use to measure how long it takes to blink your eyes?", v: "<div class='seq'>👁️</div>", c: ["seconds", "minutes", "hours", "days"], a: 0, h: "A blink is very, very quick.", e: "A blink takes less than 1 second, so we use seconds." },
      { id: "TI1-2", q: "A school day lasts about 6 …", v: "<div class='seq'>🏫</div>", c: ["hours", "minutes", "seconds", "weeks"], a: 0, h: "You go in the morning and come home after midday.", e: "A school day is about 6 hours long." },
      { id: "TI1-3", q: "Brushing your teeth takes about 2 …", v: "<div class='seq'>🪥</div>", c: ["minutes", "seconds", "hours", "days"], a: 0, h: "It is longer than a blink but much shorter than a lesson.", e: "Dentists say to brush for about 2 minutes." },
      { id: "TI1-4", q: "How many minutes are in 1 hour?", v: "<div class='seq'>⏰</div>", c: ["60", "100", "30", "24"], a: 0, h: "The minute hand goes all the way around the clock once.", e: "1 hour = 60 minutes." },
      { id: "TI1-5", q: "Which activity takes about 30 seconds?", c: ["washing your hands", "sleeping at night", "a school day", "watching a movie"], a: 0, h: "Which one is very short?", e: "Washing your hands takes about 20–30 seconds. The others take hours." }
    ]
  }
};
