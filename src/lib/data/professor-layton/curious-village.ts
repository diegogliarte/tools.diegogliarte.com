export type Region = 'us' | 'eu';

export type PuzzleInputType =
	| 'Circle Answer'
	| 'Multiple Choice'
	| 'Write Answer'
	| 'Scale'
	| 'River'
	| 'Matchstick'
	| 'Draw Line'
	| 'Sliding'
	| 'Pitcher'
	| 'Placement'
	| 'Shape Search'
	| 'Pin Board'
	| 'Chess'
	| 'Maze'
	| 'Tap Answer'
	| 'Search';

type RegionOverride = { title: string; type?: PuzzleInputType };

export type PuzzleAudit = {
	number: number;
	title: string;
	type: PuzzleInputType;
	eu?: RegionOverride;
};

export type AnswerSpec =
	| { kind: 'entry'; answers: string[]; prompt: string }
	| { kind: 'choice'; answers: string[]; choices: string[]; prompt: string }
	| { kind: 'tap'; x: number; y: number; radius: number; image: string; prompt: string }
	| { kind: 'proof'; answers: string[]; prompt: string; note: string };

const rows = `
1|Where's the Town?|Circle Answer|Where's the Village?|
2|The Crank and Slot|Multiple Choice||
3|Strange Hats|Multiple Choice||
4|Where's My House?|Circle Answer||
5|Digital Digits|Write Answer|Clock Hands|Write Answer
6|Light Weight|Scale||
7|Wolves and Chicks|River||
8|Farm Work|Write Answer||
9|One Poor Pooch|Matchstick||
10|Alphabet|Write Answer|Four Digits|Write Answer
11|Arc and Line|Write Answer||
12|Make a Rectangle|Draw Line||
13|Sinking Ship|Write Answer||
14|Which Chair?|Multiple Choice||
15|How Many Are Left?|Write Answer||
16|Triangles and Ink|Write Answer||
17|Five-Card Shuffle|Multiple Choice||
18|Of Dust and Dustpan|Matchstick||
19|Parking Lot Gridlock|Sliding|Car Park Gridlock|
20|Unfriendly Neighbors|Draw Line|Unfriendly Commute|
21|Pill Prescription|Write Answer||
22|Pigpen Partitions|Draw Line||
23|Juice Pitchers|Pitcher||
24|Milk Pitchers|Pitcher||
25|Equilateral Triangle|Placement||
26|Bottle Full of Germs|Write Answer||
27|Bickering Brothers|Placement||
28|Find the Dot|Circle Answer||
29|Five Suspects|Write Answer||
30|One-Line Puzzle 1|Circle Answer||
31|Racetrack Riddle|Write Answer||
32|Candy Jars|Write Answer|Sweet Jars|
33|Light Which One?|Circle Answer||
34|How Many Sheets?|Write Answer||
35|Strange Dots|Write Answer||
36|Too Many Mice|Write Answer||
37|Brother and Sister|Write Answer||
38|Island Hopping|Draw Line||
39|One-Line Puzzle 2|Circle Answer||
40|How Old Is Dad?|Write Answer|Father's Age|
41|Spare Change|Write Answer||
42|The Camera and Case|Write Answer||
43|Three Umbrellas|Write Answer||
44|Stamp Stumper|Draw Line||
45|Puzzled Aliens|Write Answer|Lunar Weight|Multiple Choice
46|The Biggest Star|Draw Line|Star in the Sky|Write Answer
47|On the Run|Circle Answer||
48|Cats and Mice|Write Answer||
49|1,000 Times|Write Answer||
50|OTTF?|Write Answer|Number Maze|Tap Answer
51|The Town Barbers|Multiple Choice||
52|Find a Star|Shape Search||
53|Fish Thief|Multiple Choice||
54|Monster!|Placement||
55|The Odd Sandwich|Write Answer||
56|The Lazy Guard|Write Answer||
57|Cut Which One?|Multiple Choice||
58|Get the Ball Out! 1|Sliding||
59|The Longest Path|Draw Line||
60|Weighing Cats|Multiple Choice||
61|Pin Board Shapes|Pin Board||
62|The Mysterious Note|Multiple Choice|A Tricky Inheritance|Write Answer
63|How Old Is Mom?|Write Answer|Mother's Age|
64|Odd Equations|Write Answer||
65|What's E?|Write Answer|Letters and Numbers|
66|Birthday Girl|Write Answer|Five Borrowers|Circle Answer
67|The Chocolate Code|Write Answer|How Many Sweets?|Write Answer
68|Find the Pentagons|Write Answer||
69|Chocolate Puzzle|Write Answer||
70|The Shattered Vase|Placement||
71|Sausage Thief|Multiple Choice||
72|The Sound of Silence|Circle Answer|Truth and Lies|Tap Answer
73|How Many Squares?|Pin Board||
74|A Broken Window|Multiple Choice||
75|The Wire Cube|Write Answer||
76|A Tile Square|Write Answer|Flower Garden|Tap Answer
77|Which Job?|Multiple Choice||
78|Water Pitchers|Pitcher||
79|Apples to Oranges|Sliding||
80|Too Many Queens 1|Chess||
81|Too Many Queens 2|Chess||
82|Too Many Queens 3|Chess||
83|Too Many Queens 4|Chess||
84|Which Boxes to Move?|Write Answer||
85|Weekend Getaway|Write Answer|Train Speed|Write Answer
86|Squares and Circles|Write Answer||
87|Ferris Wheel Riddle|Write Answer||
88|In a Hole|Write Answer|Leaky Tank|Write Answer
89|Which Way?|Shape Search||
90|Get the Ball Out! 2|Sliding||
91|Pattern Matching|Multiple Choice||
92|Wash Up|Maze||
93|Over the River|River||
94|Get the Ball Out! 4|Sliding||
95|A Magic Square|Placement||
96|Take the Stairs|Write Answer|On the Stairs|Tap Answer
97|Princess in a Box 1|Sliding|Maiden's Escape|
98|Card Order|Placement||
99|33333!|Placement||
100|Seven Squares|Pin Board||
101|Splitting It Up|Write Answer||
102|Aces and the Joker|Write Answer||
103|Wood Cutouts|Draw Line||
104|A Sweet Treat|Draw Line||
105|Rolling a Three|Write Answer||
106|How Many Glasses|Write Answer||
107|A Worm's Dream|Sliding|Worm in the Apple|
108|Not Knots|Multiple Choice||
109|Laziest Man on Earth|Search||
110|The Vanishing Cube|Matchstick||
111|Mystery Item|Matchstick|Making a Square|Circle Answer
112|My Beloved|Placement||
113|Pet Hotel|Matchstick|Pet Menagerie|Write Answer
114|Tetrahedron Trial|Tap Answer||
115|Odd Box Out|Circle Answer||
116|The Largest Total|Write Answer||
117|Painting a Cube|Write Answer||
118|Red and Black Cards|Write Answer||
119|Red and Blue 1|Sliding||
120|Get the Ball Out! 3|Sliding||
121|Diamond in the Flag|Write Answer||
122|The Next Die|Tap Answer||
123|Tons of Triangles|Write Answer||
124|Missing Number|Write Answer|The Rope Ladder|Write Answer
125|Rolling the Die|Write Answer||
126|Red and Blue 2|Sliding||
127|Perimeter Perplexer|Write Answer||
128|Number Lock|Placement||
129|Four Balls|Sliding||
130|Too Many Queens 5|Chess||
131|Heavier or Lighter?|Placement||
132|Princess in a Box 2|Sliding|Princess's Escape|
133|Finish the Equation|Placement||
134|Land Disputes|Placement||
135|Royal Escape|Sliding|Queen's Escape|
`.trim();

export const puzzles: PuzzleAudit[] = rows.split('\n').map((row) => {
	const [number, title, type, euTitle, euType] = row.split('|');
	return {
		number: Number(number),
		title,
		type: type as PuzzleInputType,
		...(euTitle ? { eu: { title: euTitle, ...(euType ? { type: euType as PuzzleInputType } : {}) } } : {})
	};
});

const entries: Record<number, { us: string[]; eu?: string[] }> = {
	2: { us: ['1'] },
	3: { us: ['A'] },
	5: { us: ['34'], eu: ['10'] },
	8: { us: ['50'] },
	10: { us: ['T'], eu: ['2368'] },
	11: { us: ['10'] },
	13: { us: ['13'] },
	14: { us: ['E'] },
	15: { us: ['3'] },
	16: { us: ['7'] },
	17: { us: ['D'] },
	21: { us: ['8'] },
	26: { us: ['59'] },
	29: { us: ['1'] },
	31: { us: ['1'] },
	32: { us: ['100'] },
	34: { us: ['5'] },
	35: { us: ['3'] },
	36: { us: ['1'] },
	37: { us: ['6'] },
	40: { us: ['44'] },
	41: { us: ['9'] },
	42: { us: ['95'] },
	43: { us: ['0', 'ZERO'] },
	45: { us: ['COMPASS'], eu: ['B'] },
	46: { us: [], eu: ['12'] },
	47: { us: ['B'] },
	48: { us: ['5'] },
	49: { us: ['M'] },
	50: { us: ['F'], eu: ['B'] },
	51: { us: ['A'] },
	53: { us: ['C'] },
	55: { us: ['1'] },
	56: { us: ['2'] },
	57: { us: ['D'] },
	60: { us: ['A', 'LEFT'] },
	62: { us: ['BILL'], eu: ['150'] },
	63: { us: ['43'] },
	64: { us: ['1'] },
	65: { us: ['5'] },
	66: { us: ['12', '0102', 'JANUARY2'], eu: ['D'] },
	67: { us: ['TEXTME'], eu: ['9'] },
	68: { us: ['12'] },
	69: { us: ['29'] },
	71: { us: ['C'] },
	72: { us: [], eu: ['B'] },
	73: { us: ['11'] },
	74: { us: ['A'] },
	75: { us: ['4'] },
	76: { us: ['20'], eu: ['D'] },
	77: { us: ['B'] },
	84: { us: ['3'] },
	85: { us: ['60'], eu: ['60'] },
	86: { us: ['4'] },
	87: { us: ['42'] },
	88: { us: ['WATER'], eu: ['6', 'DAY6'] },
	91: { us: ['B'] },
	96: { us: ['64'], eu: ['D'] },
	101: { us: ['6'] },
	102: { us: ['20'] },
	105: { us: ['6'] },
	106: { us: ['1'] },
	108: { us: ['C'] },
	111: { us: [], eu: ['D'] },
	113: { us: [], eu: ['2'] },
	114: { us: ['C'] },
	115: { us: ['D'] },
	116: { us: ['51'] },
	117: { us: ['1'] },
	118: { us: ['1000'] },
	121: { us: ['8'] },
	122: { us: ['C'] },
	123: { us: ['17'] },
	124: { us: ['1'], eu: ['9'] },
	125: { us: ['17'] },
	127: { us: ['26'] }
};

const proofs: Record<number, { us: string[]; eu?: string[]; prompt: string; note: string }> = {
	6: {
		us: ['3V3', '3-3'],
		prompt: 'Enter the group sizes for your first weighing (for example 2–2).',
		note: 'Checks the opening strategy; the odd weight changes each attempt.'
	},
	7: { us: ['11'], prompt: 'How many trips does your planned route use?', note: 'Checks an optimal route length.' },
	9: {
		us: ['AERIAL', 'TOPDOWN'],
		prompt: 'What viewpoint will the finished dog use?',
		note: 'Checks the intended final figure.'
	},
	12: {
		us: ['69', '6AND9'],
		prompt: 'Enter the two resulting areas, smallest first.',
		note: 'Checks the finished partition.'
	},
	18: {
		us: ['UPSIDE DOWN', 'DOWN'],
		prompt: 'Which way will the finished dustpan face?',
		note: 'Checks the intended final figure.'
	},
	19: {
		us: ['14'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	},
	20: {
		us: ['BSTRAIGHTDNORTHCSOUTHASOUTH'],
		prompt: 'Enter your route signature: B direction, D side, C side, A side.',
		note: 'Use words such as “B straight, D north, C south, A south”.'
	},
	22: { us: ['3'], prompt: 'How many partition lines will you draw?', note: 'Checks the completed partition count.' },
	23: { us: ['7'], prompt: 'How many pours does your planned route use?', note: 'Checks an optimal route length.' },
	24: { us: ['9'], prompt: 'How many pours does your planned route use?', note: 'Checks an optimal route length.' },
	25: { us: ['3'], prompt: 'How many coins will you move?', note: 'Checks the legal solution size.' },
	27: {
		us: ['136425', '152463'],
		prompt: 'Enter the clockwise number order with no separators.',
		note: 'Either orientation is accepted.'
	},
	28: {
		us: ['SOUTHEAST', 'SE'],
		prompt: 'Enter the compass direction of the point you intend to circle.',
		note: 'The available source screen was captured with its touch cursor already visible.'
	},
	38: {
		us: ['HOUSELIGHTHOUSE', 'PURPLEHOUSELIGHTHOUSE'],
		prompt: 'Name the two landmarks your bridge connects.',
		note: 'Order does not matter.'
	},
	44: {
		us: ['7'],
		prompt: 'How many one-dollar groups will your lines create?',
		note: 'Checks the completed partition.'
	},
	46: { us: ['5', 'FIVE'], prompt: 'How many points will your traced figure have?', note: 'US puzzle only.' },
	54: {
		us: ['MOON', 'CRESCENTMOON'],
		prompt: 'Which object will receive the sword?',
		note: 'Checks the final placement.'
	},
	58: {
		us: ['12'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	},
	59: {
		us: ['S', 'SSHAPE'],
		prompt: 'Which letter does the central part of your route resemble?',
		note: 'Checks the route shape.'
	},
	61: {
		us: ['DIAGONALCROSS', 'CROSS'],
		prompt: 'Name the shape and its orientation.',
		note: 'Checks the finished pin-board figure.'
	},
	70: {
		us: ['TOPRIGHT', 'UPPERRIGHT'],
		prompt: 'Which piece will remain unused?',
		note: 'Use a position, not a piece description.'
	},
	78: { us: ['15'], prompt: 'How many pours does your planned route use?', note: 'Checks an optimal route length.' },
	79: {
		us: ['26'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	},
	80: {
		us: ['3142'],
		prompt: 'Enter each queen’s row, reading columns left to right.',
		note: 'Checks one valid arrangement.'
	},
	81: {
		us: ['13524'],
		prompt: 'Enter each queen’s row, reading columns left to right.',
		note: 'Checks one valid arrangement.'
	},
	82: {
		us: ['231355', '2:3 3:1 5:5'],
		prompt: 'Enter the movable queens as column:row pairs.',
		note: 'Checks one valid completion.'
	},
	83: {
		us: ['1:3 2:1 3:7 5:8 8:6', '31375886'],
		prompt: 'Enter the movable queens as column:row pairs.',
		note: 'Checks one valid completion.'
	},
	90: {
		us: ['14'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	},
	92: { us: ['2'], prompt: 'How many valves will you open?', note: 'Checks the finished maze state.' },
	93: { us: ['7'], prompt: 'How many trips does your planned route use?', note: 'Checks an optimal route length.' },
	94: { us: ['21'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	95: {
		us: ['294753618'],
		prompt: 'Enter the square row by row with no separators.',
		note: 'Checks the finished grid.'
	},
	97: {
		us: ['40'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	},
	98: {
		us: ['DIAMONDJOKERHEARTCLUBSPADE'],
		prompt: 'Enter the five cards from left to right.',
		note: 'Suit names may be separated however you like.'
	},
	99: {
		us: ['41286-7953', '412867953'],
		prompt: 'Enter top row minus bottom row.',
		note: 'Checks one valid arrangement.'
	},
	100: {
		us: ['7'],
		prompt: 'How many squares will your finished pin board contain?',
		note: 'Checks the requested final figure.'
	},
	103: {
		us: ['H', 'HSHAPE'],
		prompt: 'Which letter does the undivided middle resemble before your last line?',
		note: 'Checks the partition plan.'
	},
	104: {
		us: ['4L', 'FOURL', '4LSHAPES'],
		prompt: 'Describe the four finished pieces in compact form.',
		note: 'For example, use a count and shape name.'
	},
	107: { us: ['23'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	110: {
		us: ['MIDDLE', 'CENTRE', 'CENTER'],
		prompt: 'Which cube will disappear?',
		note: 'Checks the intended match move.'
	},
	111: { us: ['FOOD'], prompt: 'What word will the matches form?', note: 'US puzzle only.' },
	112: {
		us: ['LADY', 'WOMAN'],
		prompt: 'What will the assembled picture show?',
		note: 'Checks the final arrangement.'
	},
	113: { us: ['CAT'], prompt: 'What word will the matches form?', note: 'US puzzle only.' },
	119: { us: ['30'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	120: { us: ['20'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	126: { us: ['44'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	128: {
		us: ['1982346', '198-2-346'],
		prompt: 'Enter left column, centre, then right column.',
		note: 'Checks one valid arrangement.'
	},
	129: {
		us: ['28'],
		eu: ['27'],
		prompt: 'How many moves does your planned route use?',
		note: 'The starting layout differs slightly by region.'
	},
	130: {
		us: ['67241753'],
		prompt: 'Enter each queen’s column, reading rows top to bottom.',
		note: 'Checks one of 92 valid arrangements.'
	},
	131: {
		us: ['4V4', '4-4'],
		prompt: 'Enter the group sizes for your first weighing.',
		note: 'Checks the opening of a valid three-weighing decision tree.'
	},
	132: { us: ['53'], prompt: 'How many moves does your planned route use?', note: 'Checks the documented route.' },
	133: {
		us: ['(3-7/4)X8=10'],
		prompt: 'Enter your finished equation.',
		note: 'Parentheses and multiplication symbols are optional.'
	},
	134: {
		us: ['9'],
		prompt: 'How many squares will each property contain?',
		note: 'Checks the equal-area final partition.'
	},
	135: {
		us: ['81'],
		prompt: 'How many moves does your planned route use?',
		note: 'Checks the shortest documented route.'
	}
};

const taps: Record<number, { us?: Omit<Extract<AnswerSpec, { kind: 'tap' }>, 'kind'> }> = {
	1: { us: { x: 48, y: 66, radius: 25, image: '001.png', prompt: 'Tap the village you intend to circle.' } },
	4: { us: { x: 109, y: 105, radius: 18, image: '004.png', prompt: 'Tap the house you intend to circle.' } },
	30: { us: { x: 69, y: 132, radius: 39, image: '030.png', prompt: 'Tap the drawing you intend to circle.' } },
	33: { us: { x: 157, y: 102, radius: 18, image: '033.png', prompt: 'Tap the object you intend to circle.' } },
	39: { us: { x: 165, y: 52, radius: 39, image: '039.png', prompt: 'Tap the drawing you intend to circle.' } },
	52: { us: { x: 66, y: 71, radius: 27, image: '052.png', prompt: 'Tap the centre of the hidden star.' } },
	72: { us: { x: 146, y: 91, radius: 26, image: '072us.png', prompt: 'Tap the word you intend to circle.' } },
	89: { us: { x: 145, y: 87, radius: 36, image: '089.png', prompt: 'Tap the centre of the hidden arrow.' } },
	109: {
		us: { x: 150, y: 148, radius: 24, image: '109.png', prompt: 'Tap where you intend to place the search circle.' }
	}
};

const choiceLetters = ['A', 'B', 'C', 'D', 'E'];

export function getPuzzle(puzzle: PuzzleAudit, region: Region) {
	return {
		title: region === 'eu' && puzzle.eu ? puzzle.eu.title : puzzle.title,
		type: region === 'eu' && puzzle.eu?.type ? puzzle.eu.type : puzzle.type
	};
}

export function getAnswerSpec(puzzle: PuzzleAudit, region: Region): AnswerSpec {
	const tap = taps[puzzle.number]?.us;
	if (tap && (region === 'us' || !puzzle.eu?.type)) return { kind: 'tap', ...tap };

	const record = entries[puzzle.number];
	const answers = region === 'eu' && record?.eu ? record.eu : record?.us;
	if (answers?.length) {
		const { type } = getPuzzle(puzzle, region);
		const onlyLetters = answers.every((answer) => /^[A-E]$/.test(answer));
		if (onlyLetters && ['Multiple Choice', 'Tap Answer', 'Circle Answer'].includes(type)) {
			return { kind: 'choice', answers, choices: choiceLetters, prompt: 'Choose the answer you plan to submit.' };
		}
		return { kind: 'entry', answers, prompt: 'Enter the answer you plan to submit.' };
	}

	const proof = proofs[puzzle.number];
	const proofAnswers = region === 'eu' && proof?.eu ? proof.eu : proof?.us;
	if (proof && proofAnswers?.length) {
		return { kind: 'proof', answers: proofAnswers, prompt: proof.prompt, note: proof.note };
	}

	throw new Error(`Missing answer specification for puzzle ${puzzle.number} (${region})`);
}

export function normalizeAnswer(value: string): string {
	return value
		.toUpperCase()
		.replace(/[×*]/g, 'X')
		.replace(/\b(AND|THE)\b/g, '')
		.replace(/[^A-Z0-9*/=()-]/g, '');
}

export function checkAnswer(spec: Exclude<AnswerSpec, { kind: 'tap' }>, value: string): boolean {
	const normalized = normalizeAnswer(value);
	return spec.answers.some((answer) => normalizeAnswer(answer) === normalized);
}

export const regionalSubstitutions = [5, 10, 45, 46, 50, 62, 66, 67, 72, 76, 85, 88, 96, 111, 113, 124];
