// Unique explanatory text, tips and FAQs for each /games/[slug] page: { about, tips: [...], faq: [[question, answer], …] }
const content = {
  snake: {
    about: "Snake is one of the oldest arcade ideas around: a line that keeps moving, grows every time it eats and ends the game if it crashes. Our version is drawn fresh in your browser with smooth controls for keyboard, swipe and an on-screen pad. Choose Slow, Normal or Fast speed to match your reflexes, and switch between Walls mode, where touching the edge ends the run, and Wrap mode, where the snake comes out on the opposite side. The longer your snake gets, the less room you have to turn, so every run turns into a small planning puzzle as well as a test of timing.",
    tips: [
      "Hug the edges early on and keep the middle of the board open for later.",
      "Move in wide loops instead of sharp zig-zags so your tail never traps you.",
      "Start on Slow while you learn, then move to Normal or Fast for higher-pressure runs.",
      "Use Wrap mode to practise long snakes without worrying about the walls.",
    ],
    faq: [
      ["How do I control the snake on a phone?", "Swipe in the direction you want to turn, or use the arrow pad below the board. On a computer you can use the arrow keys or W, A, S and D."],
      ["What is the difference between Walls and Wrap?", "In Walls mode, hitting the edge of the board ends the game. In Wrap mode the snake passes through the edge and reappears on the opposite side, so only your own tail can stop you."],
      ["Can I pause the game?", "Yes. Press Space or P to pause and resume at any time."],
      ["Is my high score saved?", "Your best score is shown while the page is open. Nothing is stored on our servers or in your browser, so it resets when you close the tab."],
    ],
  },
  "brick-breaker": {
    about: "Brick Breaker is a paddle-and-ball arcade game: keep the ball in play, bounce it into the wall of bricks and clear every one to move up a level. Where the ball lands on your paddle changes its angle, so you can aim shots instead of just blocking them. Each new level adds more rows of bricks, and from level 2 the top rows contain tougher bricks that need two hits to break. You start with three lives, and the game keeps track of your score, level and best score for the session.",
    tips: [
      "Hit the ball with the edge of the paddle to send it out at a sharp angle.",
      "Try to open a gap at the side of the wall — a ball bouncing above the bricks clears them quickly.",
      "Clear the two-hit bricks early so they don’t leave lone bricks at the end.",
      "Keep the paddle near the centre between hits so you can reach either side.",
    ],
    faq: [
      ["How do I start or relaunch the ball?", "Press Space or tap the game area. The ball waits on the paddle at the start of each level and after you lose a life."],
      ["How many lives do I have?", "You have three lives. When the ball falls past the paddle you lose one, and the game ends when none are left."],
      ["Why do some bricks not break straight away?", "From level 2 onwards, the top rows have stronger bricks that need two hits. The first hit scores 5 points and breaking the brick scores 10."],
      ["Does it work on mobile?", "Yes. Drag your finger to move the paddle and tap to launch the ball."],
    ],
  },
  "endless-runner": {
    about: "In Endless Runner you guide a small robot along a never-ending track. Crates block the ground and drones fly in at head height, so you have to decide in a split second whether to jump or duck. Coins appear along the way for bonus points. The run starts gently, but the speed keeps rising the further you go, which makes reading the obstacles ahead more and more important. A double jump gives you a second chance if you mistime a leap, and your score combines distance and coins.",
    tips: [
      "Jump a little early at higher speeds — the robot covers more ground in the air.",
      "Save your double jump for corrections instead of using it straight away.",
      "Duck under drones rather than jumping; a jump can drop you back into their path.",
      "Don’t chase every coin if it means landing on a crate.",
    ],
    faq: [
      ["What are the controls?", "Press Space, the up arrow or tap to jump, and press again in the air to double-jump. Press the down arrow to duck under flying drones."],
      ["Does the game get faster?", "Yes. The running speed rises steadily with distance until it reaches a top speed, so the later part of a run is the hardest."],
      ["How is the score calculated?", "Your score grows with the distance you cover, and every coin you collect adds bonus points."],
      ["Do I need to download anything?", "No. The game runs in your browser on desktop and mobile with no download or sign-up."],
    ],
  },
  "space-shooter": {
    about: "Space Shooter puts you in control of a small starship at the bottom of the screen facing waves of enemy drones. The drones sway from side to side and fire back, and each new wave moves faster and shoots more often than the last. Clear every enemy to trigger the next wave, and protect your ship — it has three shields, and each enemy shot that hits you costs one. Higher waves are also worth more points per enemy, so surviving longer is the key to a big score.",
    tips: [
      "Keep moving: a ship that sits still is an easy target.",
      "Clear one side of a wave first so fewer enemies can fire at you at once.",
      "Watch the enemy shots, not just the enemies — dodging matters more than firing.",
      "On touch screens your ship fires automatically, so focus on steering.",
    ],
    faq: [
      ["How do I move and shoot?", "Use the arrow keys or W, A, S and D to move, and hold Space to fire. On a touch screen, drag to move and the ship fires by itself."],
      ["How many hits can my ship take?", "Your ship has three shields. Each enemy shot that hits you removes one, and the game ends when they are all gone."],
      ["What happens when I clear a wave?", "A new wave appears straight away. Each wave moves faster and fires more often, and enemies are worth more points."],
      ["Is this game free?", "Yes. It is completely free with no sign-up, no download and no in-game purchases."],
    ],
  },
  "number-merge-2048": {
    about: "2048 is a sliding number puzzle played on a 4×4 grid. Every move slides all the tiles in one direction, and two tiles with the same number merge into one tile with double the value. A new tile appears after every move, so the board slowly fills up. The goal is to build a tile worth 2048, but you can keep playing after that for a higher score. An Undo button lets you take back a move, which makes it a good way to learn strategy without starting over.",
    tips: [
      "Pick one corner and keep your largest tile there for the whole game.",
      "Mostly use only two or three directions so the big tile never leaves its corner.",
      "Build a row of tiles that decrease in value away from the corner so merges chain together.",
      "Don’t make a move just because it’s possible — look at where the new tile could appear.",
    ],
    faq: [
      ["How do I play 2048?", "Use the arrow keys or swipe to slide every tile. Matching tiles merge, a new tile appears after each move, and the game ends when the board is full and nothing can merge."],
      ["Can I keep playing after reaching 2048?", "Yes. When you make 2048 you can choose Keep going to aim for 4096 and beyond."],
      ["Is there an undo button?", "Yes. Undo takes back your last move, which is useful for learning or recovering from a slip."],
      ["How is the score worked out?", "Every time two tiles merge, the value of the new tile is added to your score."],
    ],
  },
  "sliding-puzzle": {
    about: "The sliding puzzle is a classic: a grid of numbered tiles with one empty space, shuffled out of order. Slide tiles into the gap until the numbers run in order from left to right and top to bottom. You can pick a 3×3, 4×4 or 5×5 board — the 4×4 size is the famous 15-puzzle. Every shuffle is checked to make sure it can actually be solved, and the game counts your moves and time so you can try to beat your own result.",
    tips: [
      "Solve the top row first, then the left column, so the puzzle shrinks to a smaller one.",
      "Place the last two tiles of a row together by setting them up one below the other.",
      "Don’t disturb the rows you have already finished.",
      "Start with 3×3 to learn the method, then move up to 4×4 and 5×5.",
    ],
    faq: [
      ["How do I move a tile?", "Click or tap any tile next to the empty space and it slides into the gap. You can also use the arrow keys."],
      ["Is every puzzle solvable?", "Yes. Some random arrangements can never be solved, so every shuffle is checked and only solvable ones are used."],
      ["What sizes are available?", "You can play 3×3 (8 tiles), 4×4 (15 tiles) or 5×5 (24 tiles). Bigger boards take many more moves."],
      ["Does it track my moves?", "Yes. The game shows how many moves you made and how long you took when you solve it."],
    ],
  },
  sudoku: {
    about: "Sudoku is a logic puzzle played on a 9×9 grid divided into nine 3×3 boxes. Fill every empty cell with a number from 1 to 9 so that each row, each column and each box contains every number exactly once. Every puzzle here is generated fresh with a single unique solution. Easy puzzles start with 40 numbers filled in, Medium with 32 and Hard with 27. Notes mode lets you pencil in candidates, conflicts are highlighted in red, and a hint is there if you get stuck.",
    tips: [
      "Look for rows, columns or boxes that are almost full — they are the quickest to finish.",
      "Use Notes mode to write down every possible number for difficult cells.",
      "When a number can only fit in one cell of a box, row or column, place it there.",
      "Remove notes as you place numbers so the remaining candidates stay accurate.",
    ],
    faq: [
      ["What are the rules of Sudoku?", "Each row, each column and each 3×3 box must contain the numbers 1 to 9 exactly once. No guessing or maths is needed — only logic."],
      ["What is the difference between Easy, Medium and Hard?", "Harder puzzles start with fewer numbers: 40 on Easy, 32 on Medium and 27 on Hard. Fewer clues mean more steps of logic to solve them."],
      ["How do notes work?", "Turn on Notes (or press N) and the numbers you type are added as small pencil marks instead of answers, so you can track possible candidates."],
      ["Does every puzzle have one solution?", "Yes. Each puzzle is generated so that it has exactly one correct solution."],
    ],
  },
  "mine-finder": {
    about: "Mine Finder is a logic game played on a grid of hidden squares, some of which hide mines. Reveal a safe square and it shows a number: how many of the eight surrounding squares contain a mine. Use those clues to work out which squares are safe and which to flag. There are three boards to choose from: Beginner (9×9 with 10 mines), Intermediate (16×16 with 40 mines) and Expert (16×30 with 99 mines). Your first click is always safe, so you can never lose on the first move.",
    tips: [
      "A 1 touching only one hidden square means that square is a mine — flag it.",
      "Once a number has all its mines flagged, every other square around it is safe.",
      "Work from the edges of the cleared area, where the clues are most useful.",
      "If you truly have to guess, guess early rather than at the very end.",
    ],
    faq: [
      ["What do the numbers mean?", "Each number shows how many mines are in the eight squares touching it, including diagonals."],
      ["How do I flag a mine?", "Right-click a square on a computer. On a touch screen, turn on Flag mode and tap the square."],
      ["Can I lose on the first click?", "No. The mines are placed after your first click, so it is always safe."],
      ["How big are the boards?", "Beginner is 9×9 with 10 mines, Intermediate is 16×16 with 40 mines and Expert is 16×30 with 99 mines."],
    ],
  },
  maze: {
    about: "Maze Escape creates a brand-new maze every time you play. Start in the top-left corner and find your way to the glowing exit in the bottom-right before the clock runs too long. Choose from four sizes — Small, Medium, Large and Huge — depending on how much of a challenge you want. Every maze is built so that there is always a path to the exit. The game records your time and how many steps you took, and if you get stuck you can show the solution path.",
    tips: [
      "Follow one wall: keep your hand on the left or right wall and you will eventually reach the exit.",
      "Look ahead from the exit backwards — sometimes the route is easier to spot in reverse.",
      "Avoid long dead-end corridors by checking where they lead before entering.",
      "Try Small or Medium first to warm up before attempting Huge.",
    ],
    faq: [
      ["How do I move through the maze?", "Use the arrow keys or W, A, S and D, swipe on a touch screen, or use the on-screen arrow pad."],
      ["Does every maze have a solution?", "Yes. Each maze is generated so that every part of it is connected, which means there is always a path from the start to the exit."],
      ["Can I see the answer?", "Yes. Press Solution to show the path to the exit if you get stuck."],
      ["What sizes can I choose?", "There are four sizes: Small, Medium, Large and Huge. Larger mazes have many more paths and dead ends."],
    ],
  },
  crossword: {
    about: "Our crossword puzzles use original clues on everyday themes: Around the house, Nature, Food & kitchen, School days and Travel. Click a square or a clue and type your answers straight into the grid. Click the same square again, or press Space, to switch between Across and Down. If you are unsure, Check highlights mistakes, and you can reveal a single letter or all the answers. A shuffle button rearranges the layout of the grid so the same theme feels new.",
    tips: [
      "Start with the clues you are sure about — the crossing letters help with the rest.",
      "Short words are often easiest, so fill them in first.",
      "Use Check before Reveal so you still solve the puzzle yourself.",
      "If you are stuck, switch to a different theme and come back later.",
    ],
    faq: [
      ["How do I switch between Across and Down?", "Click the same square a second time, or press Space."],
      ["What themes are available?", "There are five themes: Around the house, Nature, Food & kitchen, School days and Travel."],
      ["Can I check my answers?", "Yes. Check marks any wrong letters, the Letter button reveals one letter, and you can also reveal all the answers."],
      ["Are the clues easy?", "The clues are written for everyday vocabulary, so they suit beginners, students and anyone who wants a relaxed puzzle."],
    ],
  },
  "tic-tac-toe": {
    about: "Tic-Tac-Toe, also called noughts and crosses, is played on a 3×3 grid. Players take turns placing X and O, and the first to get three in a row — across, down or diagonally — wins. You can play a friend on the same device or take on the computer at three levels. Easy plays mostly at random, Medium makes some mistakes, and Unbeatable plays perfectly, so the best you can do against it is a draw. It is a quick game that is great for children learning to plan ahead.",
    tips: [
      "Taking the centre square gives you the most ways to make three in a row.",
      "If the centre is taken, take a corner.",
      "Always block your opponent when they have two in a row.",
      "Try to create two threats at once — your opponent can only block one.",
    ],
    faq: [
      ["Can I play with a friend?", "Yes. Choose 2 Players and take turns on the same screen."],
      ["Can I beat the Unbeatable level?", "No — the Unbeatable computer always plays the best move. If you also play perfectly the game ends in a draw."],
      ["Who goes first?", "X goes first. When you play the computer, you are X."],
      ["Is this game good for kids?", "Yes. It is simple to learn, takes only a minute to play and teaches basic planning and blocking."],
    ],
  },
  "four-in-a-row": {
    about: "Four in a Row is a two-player strategy game played on an upright grid. Players take turns dropping a disc into a column, and the disc falls to the lowest free space. The first player to line up four of their discs horizontally, vertically or diagonally wins. You can play a friend on the same device or challenge the computer on Easy, Medium or Hard — the harder levels look further ahead before choosing a move. It is quick to learn but has a lot of depth.",
    tips: [
      "Play in the middle column early — it is part of the most possible lines.",
      "Watch for diagonal threats, which are the easiest to miss.",
      "Before every move, check whether your disc gives your opponent a space to win on top of it.",
      "Try to build two possible winning spots at once.",
    ],
    faq: [
      ["How do I drop a disc?", "Click or tap the column you want. The disc falls to the lowest empty space in that column."],
      ["Can I play against the computer?", "Yes. Choose vs Computer and pick Easy, Medium or Hard. Harder levels think more moves ahead."],
      ["Can the game end in a draw?", "Yes. If the board fills up and nobody has four in a row, the game is a draw."],
      ["Can two people play on one device?", "Yes. Choose 2 Players and take turns as Red and Yellow."],
    ],
  },
  "chess-puzzles": {
    about: "Chess Puzzles is a set of original mate-in-one positions for practising tactics. In each puzzle, find the single move that puts the opponent’s king in checkmate. Click a piece and then the square you want to move it to. If there is more than one checkmating move, any of them counts as correct. A hint highlights the piece you should move, and you can skip to the next puzzle at any time. Mate-in-one puzzles train you to spot checks, captures and threats — the habits that win real games.",
    tips: [
      "Look at every check you can give first — one of them is the answer.",
      "Count the squares the enemy king can escape to, and find a move that covers them all.",
      "Don’t forget pieces that are far away, such as rooks and bishops on long lines.",
      "Use Hint only after you have looked at every check.",
    ],
    faq: [
      ["What is mate in one?", "It is a position where you can checkmate the opponent’s king with a single move."],
      ["How do I make a move?", "Click a piece, then click the square you want to move it to."],
      ["What if I find a different checkmate?", "Any move that gives checkmate counts as correct, even if it is not the one we had in mind."],
      ["Are these puzzles for beginners?", "Yes. Mate-in-one puzzles are a great way for beginners and improving players to practise spotting tactics."],
    ],
  },
  "rock-paper-scissors": {
    about: "Rock Paper Scissors is the quickest game there is: rock beats scissors, scissors beat paper and paper beats rock. Here you play against the computer in one of two modes. Random mode picks completely at random, just like a fair opponent. Smart mode watches your choices and tries to predict your next move, so if you fall into a pattern it will start beating you. Play a best-of-5 match or free play, and see whether you can stay unpredictable.",
    tips: [
      "People often avoid repeating the same choice — the Smart computer knows this.",
      "Mix up your patterns instead of cycling rock, paper, scissors in order.",
      "After a loss, many players switch to what would have beaten their opponent; try doing something else.",
      "Random mode is the fairest test of luck, while Smart mode tests strategy.",
    ],
    faq: [
      ["What are the rules?", "Rock beats scissors, scissors beat paper and paper beats rock. If both choose the same, the round is a tie."],
      ["What does Smart mode do?", "It looks at the choices you have made so far and tries to guess your next one, so predictable patterns will lose."],
      ["What is a best-of-5 match?", "The first player to win three rounds wins the match. Free play keeps going with a running score."],
      ["Is the Random computer fair?", "Yes. In Random mode the computer picks each option with equal chance."],
    ],
  },
  "memory-sequence": {
    about: "Memory Sequence is a light-and-sound memory game with four coloured pads. Watch the pads light up in order, then repeat the sequence by tapping them yourself. Each round adds one more step, and the playback gets faster as the sequence grows, so it becomes a real test of short-term memory and concentration. In Strict mode one mistake ends the game; turn it off and you get one retry. You can play with a mouse, by tapping, or with the keys 1 to 4.",
    tips: [
      "Say the colours or numbers quietly to yourself as they play.",
      "Group the sequence into chunks of three or four to remember it more easily.",
      "Use the keys 1–4 on a keyboard for faster, more accurate input.",
      "Practise with Strict mode off, then switch it on for a true score.",
    ],
    faq: [
      ["How do I play?", "Press Start, watch the pads light up, then repeat the same order by tapping the pads or pressing keys 1 to 4."],
      ["What is Strict mode?", "In Strict mode a single mistake ends the game. With Allow 1 retry selected, the sequence plays again once after a mistake."],
      ["Does it get harder?", "Yes. Each round adds one step and the sequence plays faster as it gets longer."],
      ["Can this improve my memory?", "Regular practice can help your working memory and focus, and it is a fun way to train concentration."],
    ],
  },
  "memory-match": {
    about: "Memory Match is a card game also known as Concentration or Pairs. All the cards start face down. Flip two at a time: if they match, they stay open, and if not, they turn back over. Remember where each picture is and find every pair in as few moves as possible. Choose 12, 16 or 24 cards depending on how hard you want it, and the game counts your moves and time so you can try to improve. It is a good brain game for children and adults alike.",
    tips: [
      "Flip cards in a fixed order, row by row, so it is easier to remember positions.",
      "When you flip a new card, think about whether you have already seen its partner.",
      "Start with 12 cards, then move up to 16 and 24.",
      "Try to beat your previous number of moves rather than your time.",
    ],
    faq: [
      ["How do I play Memory Match?", "Flip two cards. If they show the same picture they stay open; otherwise they flip back. Find all the pairs to win."],
      ["How many cards can I play with?", "You can choose 12, 16 or 24 cards — that is 6, 8 or 12 pairs."],
      ["Is this game good for kids?", "Yes. It is simple, colourful and helps children practise memory and concentration."],
      ["What does the score show?", "When you finish, the game shows how many moves you made and how long it took."],
    ],
  },
  "pattern-recognition": {
    about: "Pattern Recognition tests how quickly you can spot the rule behind a sequence. Each round has 10 questions that mix number patterns (such as adding the same amount, multiplying, square numbers or adding the two previous numbers), rotating shapes and repeating symbols. Study the sequence, then pick the option that comes next. Correct answers score points, and faster answers earn a bonus. If you pick a wrong answer, the game shows you the rule, so you learn something from every mistake.",
    tips: [
      "For numbers, check the difference between each pair first, then try ratios.",
      "If differences grow, see whether the numbers are squares or sums of the two before.",
      "For shapes, watch the angle — it often turns by the same amount each step.",
      "For symbols, look for a block that repeats.",
    ],
    faq: [
      ["What kinds of patterns are included?", "Number sequences, rotating shapes and repeating symbol patterns, mixed together in each round."],
      ["How is the score calculated?", "Each correct answer scores points, with a bonus for answering quickly."],
      ["How many questions are there?", "Each round has 10 questions. You can play again for a new set."],
      ["Is this an IQ test?", "No. It is a fun logic game that uses the same kind of thinking as some aptitude tests, but it is not a measure of IQ."],
    ],
  },
  "number-guessing": {
    about: "In Number Guessing the computer thinks of a secret number and you try to find it in as few guesses as possible. Choose a range of 1–100, 1–500 or 1–1000. After each guess you are told whether the secret number is higher or lower, and a heat meter shows how close you are, from cold to burning hot. It is a simple game, but it is also a nice way to learn a smart strategy: halving the range with every guess finds any number up to 1000 in at most 10 tries.",
    tips: [
      "Guess the middle of the range first, such as 50 for 1–100.",
      "Keep halving the remaining range after each Higher or Lower answer.",
      "Use the heat meter to fine-tune when you are close.",
      "With perfect halving, 1–100 takes at most 7 guesses.",
    ],
    faq: [
      ["How do I play?", "Pick a range, type a guess and press Guess. You will see whether the number is higher or lower, plus how close you are."],
      ["What ranges can I choose?", "You can play with 1–100, 1–500 or 1–1000."],
      ["What is the best strategy?", "Always guess the middle of the numbers that are still possible. This halves the options every time."],
      ["What does the heat meter mean?", "It shows how close your last guess was, from Cold to Cool, Warm, Hot and Burning hot."],
    ],
  },
  hangman: {
    about: "Hangman is a word-guessing game. A hidden word is shown as blank spaces, and you guess it one letter at a time. Correct letters appear in their places; each wrong letter adds a piece to the drawing, and after six misses the round is over. Words come from five themed lists — Animals, Fruits, Countries, Technology and Sports — and the theme acts as your hint. Play with the on-screen keyboard or your own keyboard. It is a fun way to practise spelling and vocabulary.",
    tips: [
      "Start with common vowels like E, A and O.",
      "Then try common consonants such as T, N, S, R and L.",
      "Use the theme to think of words that fit the length.",
      "Look for common endings like -ING, -ER or -TION.",
    ],
    faq: [
      ["How many wrong guesses do I get?", "You can make six wrong guesses. The round ends when the drawing is complete."],
      ["What themes are available?", "Animals, Fruits, Countries, Technology and Sports."],
      ["Can I use my keyboard?", "Yes. Type letters on your keyboard or tap the on-screen letters."],
      ["Is Hangman good for learning English?", "Yes. It helps with spelling and vocabulary, and the themes make it easy for learners."],
    ],
  },
  "spot-the-difference": {
    about: "Spot the Difference shows two scenes side by side that look the same but have five small changes. Find all five by clicking them in either picture. Every scene is drawn fresh by the game, so you will never run out of new puzzles. Be careful, though — five wrong clicks and the round is over. If you are stuck, the Hint button points you towards a difference you haven’t found yet, and New scene gives you a fresh picture at any time.",
    tips: [
      "Scan the pictures in sections, such as top to bottom, rather than all at once.",
      "Compare colours, sizes and missing objects separately.",
      "Look at the edges of the picture — differences there are easy to miss.",
      "Click only when you are sure to avoid using up your misses.",
    ],
    faq: [
      ["How many differences are there?", "Each scene has exactly five differences."],
      ["What happens if I click the wrong place?", "It counts as a miss. After five misses the round ends and you can try again."],
      ["Do the puzzles repeat?", "No. Every scene is generated fresh, so there is always a new puzzle."],
      ["Can I get help?", "Yes. Use Hint to highlight one of the differences you haven’t found yet."],
    ],
  },
  "reaction-time": {
    about: "The Reaction Time Test measures how quickly you respond to something you see. Click Start and wait — after a random delay the screen turns green, and you click or press Space as fast as you can. The test runs for five rounds and shows your average time in milliseconds, along with a rating. If you click before the screen turns green, that round restarts, so guessing doesn’t help. Most people score somewhere between 200 and 300 milliseconds.",
    tips: [
      "Rest your finger on the mouse button or Space bar before the screen changes.",
      "Focus on the centre of the screen and stay relaxed.",
      "A wired mouse and a fast screen can give slightly better results.",
      "Take the test a few times — your first attempt is usually the slowest.",
    ],
    faq: [
      ["What is a good reaction time?", "Under 250 ms is excellent, around 250–300 ms is above average, and 300–380 ms is average. Under 200 ms is very fast."],
      ["Why did my round restart?", "You clicked before the screen turned green. Early clicks restart that round so the result stays fair."],
      ["How is my score calculated?", "Your score is the average of five rounds, shown in milliseconds."],
      ["Does my device affect the result?", "Slightly. Screen refresh rate and input lag add a few milliseconds, so compare scores on the same device."],
    ],
  },
  "typing-challenge": {
    about: "Typing Challenge is a fast typing game against the clock. A word appears on screen; type it correctly and press Space or Enter to score. You start with 30 seconds, and every correct word adds a little extra time — longer words add more. Type five words in a row without a mistake to build a combo that multiplies your points, but one wrong word resets the combo. Choose Easy, Medium or Hard word lists. It is a fun way to improve both speed and accuracy.",
    tips: [
      "Accuracy beats speed: a wrong word resets your combo multiplier.",
      "Read the next word while you finish typing the current one.",
      "Keep your fingers on the home row and avoid looking at the keyboard.",
      "Harder levels use longer words, which add more time when typed correctly.",
    ],
    faq: [
      ["How does the timer work?", "You start with 30 seconds. Each correct word adds extra time based on its length, up to a maximum of 60 seconds. The game ends at zero."],
      ["How does the combo work?", "Every five correct words in a row increases your multiplier by 0.5×. A mistake resets the combo to zero."],
      ["What do the difficulty levels change?", "Easy, Medium and Hard use different word lists, with longer and less common words at higher levels."],
      ["Can I use this to practise typing?", "Yes. It works well as a warm-up. For a full words-per-minute test, try our English Typing Test tool."],
    ],
  },
};

export const getGameContent = (slug) => content[slug];
