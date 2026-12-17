// Art Appreciation – 75-Item Practice Examination Data
// Based exclusively on the uploaded Art Appreciation Final Exam Reviewer.

window.EXAM_DATA = {
  meta: {
    title: "Art Appreciation – 75-Item Practice Examination",
    subtitle: "College Level · Complete Interactive Exam & Answer Key",
    instructions:
      "Read each question carefully. Choose the best answer for Multiple Choice, determine whether each statement is True or False, and supply the missing term for Fill in the Blanks.",
    scopeNote:
      "This practice examination is based exclusively on the uploaded Art Appreciation Final Exam Reviewer. It covers Art History, Fine Art Media and Techniques, Architecture, Time-Based Art, Digital Technology, and Research and Evaluation of Art Information.",
    recommendation:
      "Pay particular attention to distinguishing similar concepts, especially Romanesque vs. Gothic, Analytic vs. Synthetic Cubism, Buon fresco vs. Fresco secco, and the three levels of source materials. These are good topics to test your understanding beyond simple memorization.",
    encouragement: "Good luck on your exam! You've got this."
  },
  parts: [
    {
      id: "part1",
      roman: "I",
      title: "Part I – Multiple Choice",
      shortTitle: "Part I: Multiple Choice",
      range: "Items 1–25",
      count: 25,
      instructions: "Choose the letter of the correct answer."
    },
    {
      id: "part2",
      roman: "II",
      title: "Part II – True or False",
      shortTitle: "Part II: True or False",
      range: "Items 26–50",
      count: 25,
      instructions: "Select TRUE if the statement is correct and FALSE if it is incorrect."
    },
    {
      id: "part3",
      roman: "III",
      title: "Part III – Fill in the Blanks",
      shortTitle: "Part III: Fill in the Blanks",
      range: "Items 51–75",
      count: 25,
      instructions: "Supply the exact term, name, or concept that completes each statement."
    }
  ],
  questions: [
    // =========================================================================
    // PART I – MULTIPLE CHOICE (1–25)
    // =========================================================================
    {
      id: 1,
      part: "part1",
      type: "mcq",
      promptHtml: "Which of the following best describes the Neolithic Revolution?",
      options: {
        A: "The development of writing systems and urban governments.",
        B: "The development of crop planting, harvesting, and animal domestication.",
        C: "The introduction of bronze sculpture and monumental painting.",
        D: "The transition from religious art to secular art."
      },
      answer: "B",
      keySummary: "Development of agriculture and animal domestication",
      explanationHtml:
        "The Neolithic Revolution involved developing the technology to plant and harvest crops and domesticate animals. This transition allowed nomads to become settled."
    },
    {
      id: 2,
      part: "part1",
      type: "mcq",
      promptHtml: "What was the primary purpose of cylinder seals in ancient Mesopotamia?",
      options: {
        A: "To decorate the walls of temples.",
        B: "To record agricultural harvests through paintings.",
        C: "To function as signatures when rolled onto clay.",
        D: "To serve as burial objects for political leaders."
      },
      answer: "C",
      keySummary: "Signatures on clay",
      explanationHtml:
        "Cylinder seals were carved in reverse and rolled onto clay to function as signatures."
    },
    {
      id: 3,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Why did Ancient Egyptian art maintain consistent styles and conventions for thousands of years?",
      options: {
        A: "Artists were prohibited from experimenting with new materials.",
        B: "Consistency represented stability and divine balance.",
        C: "Egyptian rulers preferred Greek artistic traditions.",
        D: "Artists wanted to imitate the natural appearance of objects."
      },
      answer: "B",
      keySummary: "Stability and divine balance",
      explanationHtml:
        "Egyptian art maintained consistent conventions because stability and divine balance were important to their beliefs."
    },
    {
      id: 4,
      part: "part1",
      type: "mcq",
      promptHtml: "In Classical Greek art, what does the term <em>canon</em> refer to?",
      options: {
        A: "A technique for producing bronze sculptures.",
        B: "A collection of religious paintings.",
        C: "A standard or rule for proportions and beauty.",
        D: "A method of creating architectural columns."
      },
      answer: "C",
      keySummary: "Standard or rule for proportions and beauty",
      explanationHtml:
        "A canon establishes a standard of beauty. Polykleitos connected ideal proportions with mathematical ratios."
    },
    {
      id: 5,
      part: "part1",
      type: "mcq",
      promptHtml: "Which architectural feature refers to the upper band of windows in a church?",
      options: {
        A: "Apse",
        B: "Clerestory",
        C: "Narthex",
        D: "Ambulatory"
      },
      answer: "B",
      keySummary: "Clerestory",
      explanationHtml:
        "The clerestory is the upper band of windows that allows light into a church."
    },
    {
      id: 6,
      part: "part1",
      type: "mcq",
      promptHtml: "What is the function of the mihrab in an Islamic mosque?",
      options: {
        A: "It serves as the pulpit for the Friday sermon.",
        B: "It indicates the direction of Mecca.",
        C: "It functions as the tower for the call to prayer.",
        D: "It provides a courtyard for ablutions."
      },
      answer: "B",
      keySummary: "Indicates the direction of Mecca",
      explanationHtml:
        "The mihrab is a niche that indicates the direction of Mecca."
    },
    {
      id: 7,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which characteristic distinguishes Gothic architecture from Romanesque architecture?",
      options: {
        A: "Massive piers and rounded arches.",
        B: "Thick walls and simple geometric decoration.",
        C: "Pointed arches, ribbed vaults, and large windows.",
        D: "Wooden ceilings and small openings."
      },
      answer: "C",
      keySummary: "Pointed arches, ribbed vaults, and large windows",
      explanationHtml:
        "Gothic architecture features pointed arches, slender columns, ribbed vaults, and large windows."
    },
    {
      id: 8,
      part: "part1",
      type: "mcq",
      promptHtml:
        "In Fan Kuan's <em>Travelers by Streams and Mountains</em>, what does the term <em>shanshui hua</em> mean?",
      options: {
        A: "Floating world painting.",
        B: "Mountain water painting.",
        C: "Sacred landscape painting.",
        D: "Ink and paper painting."
      },
      answer: "B",
      keySummary: "Mountain water painting",
      explanationHtml:
        "<em>Shanshui hua</em> literally means mountain water painting and refers to the Chinese landscape painting tradition."
    },
    {
      id: 9,
      part: "part1",
      type: "mcq",
      promptHtml:
        "In the Shiva Nataraja sculpture, what does the ring of fire symbolize?",
      options: {
        A: "Destruction of ignorance.",
        B: "The cycle of human life.",
        C: "The cosmos.",
        D: "The creation of the universe through sound."
      },
      answer: "C",
      keySummary: "The cosmos",
      explanationHtml:
        "The ring of fire surrounding Shiva Nataraja symbolizes the cosmos."
    },
    {
      id: 10,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which artist is associated with the Arena (Scrovegni) Chapel frescoes and the development of earthly, weighty figures with a strong sense of space?",
      options: {
        A: "Cimabue",
        B: "Giotto",
        C: "Leonardo da Vinci",
        D: "Nicola Pisano"
      },
      answer: "B",
      keySummary: "Giotto",
      explanationHtml:
        "Giotto is known for earthly, weighty figures, spatial depth, and visual storytelling."
    },
    {
      id: 11,
      part: "part1",
      type: "mcq",
      promptHtml: "What was a major characteristic of High Renaissance art?",
      options: {
        A: "Distorted figures and exaggerated proportions.",
        B: "Elegant and ideally beautiful figures.",
        C: "Strict rejection of scientific observation.",
        D: "Exclusive focus on abstract geometric shapes."
      },
      answer: "B",
      keySummary: "Elegant and ideally beautiful figures",
      explanationHtml:
        "High Renaissance art emphasized elegant and ideally beautiful figures."
    },
    {
      id: 12,
      part: "part1",
      type: "mcq",
      promptHtml: "What was the primary concern of Martin Luther's 95 Theses in 1517?",
      options: {
        A: "The rejection of classical artistic traditions.",
        B: "Opposition to the sale of indulgences.",
        C: "The abolition of religious paintings.",
        D: "The promotion of the seven sacraments."
      },
      answer: "B",
      keySummary: "Opposition to the sale of indulgences",
      explanationHtml:
        "Martin Luther's 95 Theses challenged the sale of indulgences in 1517."
    },
    {
      id: 13,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which artist was known for dramatic realism and strong light-dark contrast during the Baroque period?",
      options: {
        A: "Annibale Carracci",
        B: "Peter Paul Rubens",
        C: "Caravaggio",
        D: "Gian Lorenzo Bernini"
      },
      answer: "C",
      keySummary: "Caravaggio",
      explanationHtml:
        "Caravaggio was recognized for dramatic realism and strong light-dark contrast."
    },
    {
      id: 14,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which artistic movement emerged as a reaction against Rococo and emphasized reason, clarity of form, and classical subjects?",
      options: {
        A: "Romanticism",
        B: "Impressionism",
        C: "Neo-Classicism",
        D: "Futurism"
      },
      answer: "C",
      keySummary: "Neo-Classicism",
      explanationHtml:
        "Neo-Classicism reacted against Rococo and favored reason, classical subjects, and clarity of form."
    },
    {
      id: 15,
      part: "part1",
      type: "mcq",
      promptHtml:
        "In Delacroix's <em>Liberty Leading the People</em>, what does the female figure of Liberty represent?",
      options: {
        A: "Marianne, the personification of freedom.",
        B: "The monarchy and aristocracy.",
        C: "The Catholic Church.",
        D: "The industrial working class alone."
      },
      answer: "A",
      keySummary: "Marianne, personification of freedom",
      explanationHtml:
        "Marianne represents freedom and carries the French tricolor in Delacroix's painting."
    },
    {
      id: 16,
      part: "part1",
      type: "mcq",
      promptHtml: "What is the defining characteristic of Impressionist painting?",
      options: {
        A: "Smooth surfaces without visible brushstrokes.",
        B: "Small strokes of pure color that mix in the viewer's eye.",
        C: "Strictly geometric forms and shallow space.",
        D: "Detailed historical and religious narratives."
      },
      answer: "B",
      keySummary: "Small strokes of pure color mixed by the eye",
      explanationHtml:
        "Impressionists used small strokes of pure color that visually mix in the viewer's eye."
    },
    {
      id: 17,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which development in photography allowed multiple positive prints to be produced from a paper negative?",
      options: {
        A: "Daguerreotype",
        B: "Camera obscura",
        C: "Calotype",
        D: "Collodion wet plate"
      },
      answer: "C",
      keySummary: "Calotype",
      explanationHtml:
        "Talbot's calotype used a paper negative that allowed multiple positive prints."
    },
    {
      id: 18,
      part: "part1",
      type: "mcq",
      promptHtml: "What distinguishes Synthetic Cubism from Analytic Cubism?",
      options: {
        A: "Synthetic Cubism focuses on analyzing forms into smaller visual components.",
        B: "Synthetic Cubism involves piecing together forms.",
        C: "Synthetic Cubism rejects the use of multiple viewpoints.",
        D: "Synthetic Cubism exclusively uses realistic representation."
      },
      answer: "B",
      keySummary: "Piecing together forms",
      explanationHtml:
        "Synthetic Cubism assembled or pieced together forms, unlike Analytic Cubism, which analyzed forms."
    },
    {
      id: 19,
      part: "part1",
      type: "mcq",
      promptHtml: "Which statement best describes the goals of Italian Futurism?",
      options: {
        A: "To preserve traditional artistic techniques and classical subjects.",
        B: "To celebrate speed, machines, and movement while attacking tradition.",
        C: "To emphasize religious symbolism and spiritual devotion.",
        D: "To reproduce everyday life through realistic paintings."
      },
      answer: "B",
      keySummary: "Celebrating speed, machines, and movement",
      explanationHtml:
        "Futurism celebrated modern technology, speed, machines, and movement."
    },
    {
      id: 20,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which movement is characterized by large-scale, non-objective artworks, visible artistic processes, and the absence of a clear focal point?",
      options: {
        A: "Pop Art",
        B: "Minimalism",
        C: "Abstract Expressionism",
        D: "Neo-Classicism"
      },
      answer: "C",
      keySummary: "Abstract Expressionism",
      explanationHtml:
        "Abstract Expressionism emphasized large, non-objective works and the visible process of artistic creation."
    },
    {
      id: 21,
      part: "part1",
      type: "mcq",
      promptHtml: "What is the main principle of Conceptual Art?",
      options: {
        A: "Artistic value depends primarily on the materials used.",
        B: "The artist's thinking and ideas are central to the artwork.",
        C: "Art must always represent recognizable objects.",
        D: "An artwork must be physically permanent."
      },
      answer: "B",
      keySummary: "The artist's thinking and ideas",
      explanationHtml:
        "Conceptual Art prioritizes the idea or thinking behind the artwork rather than requiring a physical object."
    },
    {
      id: 22,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which painting medium uses egg yolk as its binder and is known for fast drying and a matte finish?",
      options: {
        A: "Encaustic",
        B: "Oil",
        C: "Tempera",
        D: "Watercolor"
      },
      answer: "C",
      keySummary: "Tempera",
      explanationHtml:
        "Tempera uses egg yolk as its binder and produces a fast-drying matte surface."
    },
    {
      id: 23,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which printmaking technique involves cutting away the surrounding material so that the raised surface receives the ink?",
      options: {
        A: "Intaglio",
        B: "Planar",
        C: "Relief",
        D: "Lithography"
      },
      answer: "C",
      keySummary: "Relief",
      explanationHtml:
        "Relief printmaking uses the raised surface to receive ink while the surrounding material is removed."
    },
    {
      id: 24,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which sculptural method is subtractive and involves removing material to produce a form?",
      options: {
        A: "Modeling",
        B: "Casting",
        C: "Construction",
        D: "Carving"
      },
      answer: "D",
      keySummary: "Carving",
      explanationHtml:
        "Carving is subtractive because the artist removes material to create the sculpture."
    },
    {
      id: 25,
      part: "part1",
      type: "mcq",
      promptHtml:
        "Which level of source material refers to the actual artwork, an artist's own writings, or other original materials?",
      options: {
        A: "First level",
        B: "Second level",
        C: "Third level",
        D: "Advanced second level"
      },
      answer: "A",
      keySummary: "First level",
      explanationHtml:
        "First-level sources are original materials, including actual artworks and artists' own writings."
    },

    // =========================================================================
    // PART II – TRUE OR FALSE (26–50)
    // =========================================================================
    {
      id: 26,
      part: "part2",
      type: "tf",
      promptHtml:
        "The Chauvet-Pont-d'Arc cave paintings are more than 30,000 years old and were discovered in 1994.",
      answer: "TRUE",
      explanationHtml:
        "Chauvet-Pont-d'Arc is more than 30,000 years old and was discovered in 1994."
    },
    {
      id: 27,
      part: "part2",
      type: "tf",
      promptHtml:
        "The Neolithic Revolution caused people to become more nomadic because agriculture required frequent movement.",
      answer: "FALSE",
      explanationHtml:
        "Agriculture and animal domestication allowed nomads to become settled communities."
    },
    {
      id: 28,
      part: "part2",
      type: "tf",
      promptHtml:
        "Uruk was considered the first known theocracy because its chief priest also served as its political leader.",
      answer: "TRUE",
      explanationHtml:
        "Uruk was the first known theocracy because its chief priest also held political authority."
    },
    {
      id: 29,
      part: "part2",
      type: "tf",
      promptHtml:
        "In Ancient Egyptian belief, the living king was associated with Osiris, while the dead king was associated with Horus.",
      answer: "FALSE",
      explanationHtml:
        "The living king was associated with Horus, while the dead king was associated with Osiris."
    },
    {
      id: 30,
      part: "part2",
      type: "tf",
      promptHtml:
        "Greek sculptors primarily worked in marble, while Roman artists produced bronze copies of Greek sculptures.",
      answer: "FALSE",
      explanationHtml:
        "Greeks primarily produced bronze sculptures, while Romans copied Greek sculptures in marble."
    },
    {
      id: 31,
      part: "part2",
      type: "tf",
      promptHtml:
        'Petrarch described the Middle Ages as the "Dark Ages," although the reviewer considers this description misleading.',
      answer: "TRUE",
      explanationHtml:
        'Petrarch used the term "Dark Ages," but the reviewer considers it misleading because Christianity, universities, and the rule of law flourished.'
    },
    {
      id: 32,
      part: "part2",
      type: "tf",
      promptHtml:
        "During the third century, Early Christian artists commonly represented the Nativity, Crucifixion, and Resurrection.",
      answer: "FALSE",
      explanationHtml:
        "Early Christian artists did not commonly depict the Nativity, Crucifixion, or Resurrection during the third century. They used Old Testament stories to represent salvation."
    },
    {
      id: 33,
      part: "part2",
      type: "tf",
      promptHtml: "The nave is the long, tall central hall of a church.",
      answer: "TRUE",
      explanationHtml: "The nave is the long, tall central hall of a church."
    },
    {
      id: 34,
      part: "part2",
      type: "tf",
      promptHtml: "The Dome of the Rock is a mosque built during the Umayyad dynasty.",
      answer: "FALSE",
      explanationHtml:
        "The Dome of the Rock was built during the Umayyad period, but it is not a mosque."
    },
    {
      id: 35,
      part: "part2",
      type: "tf",
      promptHtml:
        "A minaret is a tower used for the call to prayer in Islamic architecture.",
      answer: "TRUE",
      explanationHtml: "A minaret is the tower used for the call to prayer."
    },
    {
      id: 36,
      part: "part2",
      type: "tf",
      promptHtml:
        "Romanesque architecture is characterized by pointed arches, slender columns, and ribbed vaults.",
      answer: "FALSE",
      explanationHtml:
        "Romanesque architecture uses rounded arches, massive supports, and heavy construction. Pointed arches and ribbed vaults characterize Gothic architecture."
    },
    {
      id: 37,
      part: "part2",
      type: "tf",
      promptHtml:
        'In Shiva Nataraja, the abhaya mudra communicates the message "be not afraid."',
      answer: "TRUE",
      explanationHtml: 'The abhaya mudra is the gesture meaning "be not afraid."'
    },
    {
      id: 38,
      part: "part2",
      type: "tf",
      promptHtml:
        "Classic Maya portrait stelae were placed in plazas to communicate political and religious messages and demonstrate the ruler's authority.",
      answer: "TRUE",
      explanationHtml:
        "Maya stelae communicated political and religious messages and demonstrated the authority of rulers."
    },
    {
      id: 39,
      part: "part2",
      type: "tf",
      promptHtml:
        "Leonardo da Vinci worked for Ludovico Sforza in Milan and painted the Last Supper.",
      answer: "TRUE",
      explanationHtml:
        "Leonardo worked for Ludovico Sforza in Milan and produced <em>The Last Supper</em>."
    },
    {
      id: 40,
      part: "part2",
      type: "tf",
      promptHtml:
        "The Council of Trent supported the Protestant teaching of justification by faith alone and rejected religious art.",
      answer: "FALSE",
      explanationHtml:
        "The Council of Trent rejected justification by faith alone and affirmed good works, the seven sacraments, scripture plus tradition, and religious art."
    },
    {
      id: 41,
      part: "part2",
      type: "tf",
      promptHtml:
        "During the Baroque period, Catholic art aimed to instruct, delight, and move its audience.",
      answer: "TRUE",
      explanationHtml:
        "Catholic Baroque art aimed to instruct, delight, and move its audience."
    },
    {
      id: 42,
      part: "part2",
      type: "tf",
      promptHtml:
        "Rococo art was characterized by playful themes, pastel colors, and loose brushwork.",
      answer: "TRUE",
      explanationHtml:
        "Rococo featured playful subjects, pastel colors, and loose brushwork."
    },
    {
      id: 43,
      part: "part2",
      type: "tf",
      promptHtml:
        "Impressionist painters primarily focused on historical and religious subjects rather than landscapes and everyday life.",
      answer: "FALSE",
      explanationHtml:
        "Impressionists focused on landscapes, everyday life, light, and atmosphere rather than traditional history painting."
    },
    {
      id: 44,
      part: "part2",
      type: "tf",
      promptHtml:
        "The Daguerreotype produced a single image, while Talbot's calotype used a paper negative that allowed multiple copies.",
      answer: "TRUE",
      explanationHtml:
        "The Daguerreotype produced a single image, while the calotype used a negative to create multiple prints."
    },
    {
      id: 45,
      part: "part2",
      type: "tf",
      promptHtml:
        "Surrealism developed from Dada and emphasized access to the subconscious through pure psychic automatism.",
      answer: "TRUE",
      explanationHtml:
        "Surrealism developed from Dada and emphasized the subconscious through pure psychic automatism."
    },
    {
      id: 46,
      part: "part2",
      type: "tf",
      promptHtml:
        "The Great German Art Exhibition promoted Expressionism and modern art, while the Degenerate Art Exhibition promoted classical and heroic imagery.",
      answer: "FALSE",
      explanationHtml:
        "The Great German Art Exhibition promoted classical and heroic imagery, while the Degenerate Art Exhibition ridiculed Expressionism and modern art."
    },
    {
      id: 47,
      part: "part2",
      type: "tf",
      promptHtml:
        "Pop Art frequently used subjects from comics and advertising.",
      answer: "TRUE",
      explanationHtml:
        "Pop Art incorporated subjects from popular culture, including comics and advertising."
    },
    {
      id: 48,
      part: "part2",
      type: "tf",
      promptHtml:
        "In printmaking, images are transferred from a matrix and generally appear reversed in the printed result.",
      answer: "TRUE",
      explanationHtml:
        "Printmaking uses a matrix to produce multiple images, which appear reversed."
    },
    {
      id: 49,
      part: "part2",
      type: "tf",
      promptHtml:
        "Buon fresco involves applying pigment to dry plaster using egg tempera as its binder.",
      answer: "FALSE",
      explanationHtml:
        "Buon fresco uses pigment mixed with water applied to wet lime plaster without a binder. Fresco secco is applied to dry plaster and requires a binder."
    },
    {
      id: 50,
      part: "part2",
      type: "tf",
      promptHtml:
        "Corroboration involves finding two or more credible sources that support the same information.",
      answer: "TRUE",
      explanationHtml:
        "Corroboration means confirming information through two or more credible sources."
    },

    // =========================================================================
    // PART III – FILL IN THE BLANKS (51–75)
    // =========================================================================
    {
      id: 51,
      part: "part3",
      type: "fill",
      promptParts: [
        "The oldest firmly dated ornament identified in the reviewer consists of 82,000-year-old ",
        " shells from Morocco."
      ],
      blanks: [
        {
          expected: "Nassarius",
          accepted: ["nassarius", "nassarius snail"]
        }
      ],
      displayAnswer: "Nassarius",
      explanationHtml:
        "The oldest firmly dated ornament identified in the reviewer consists of pierced Nassarius snail shells covered with red ochre."
    },
    {
      id: 52,
      part: "part3",
      type: "fill",
      promptParts: [
        "The fertile lands surrounding the Nile were called ",
        ', meaning "black lands."'
      ],
      blanks: [
        {
          expected: "Kemet",
          accepted: ["kemet"]
        }
      ],
      displayAnswer: "Kemet",
      explanationHtml:
        'Kemet means "black lands" and refers to the fertile land surrounding the Nile.'
    },
    {
      id: 53,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Egyptian concept referring to the spirit of kingship is called ",
        "."
      ],
      blanks: [
        {
          expected: "Ka",
          accepted: ["ka"]
        }
      ],
      displayAnswer: "Ka",
      explanationHtml:
        "Ka represents the spirit of kingship in Ancient Egyptian belief."
    },
    {
      id: 54,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Mesopotamian writing system consisting of tablets made from dried mud is called ",
        "."
      ],
      blanks: [
        {
          expected: "Cuneiform",
          accepted: ["cuneiform"]
        }
      ],
      displayAnswer: "Cuneiform",
      explanationHtml:
        "Cuneiform was written on dried mud tablets and was among the earliest writing systems."
    },
    {
      id: 55,
      part: "part3",
      type: "fill",
      promptParts: [
        'The Byzantine capital known as the "New Rome" was ',
        "."
      ],
      blanks: [
        {
          expected: "Constantinople",
          accepted: ["constantinople"]
        }
      ],
      displayAnswer: "Constantinople",
      explanationHtml:
        'The Byzantine Empire\'s capital was Constantinople, also known as the "New Rome."'
    },
    {
      id: 56,
      part: "part3",
      type: "fill",
      promptParts: [
        "The semicircular far end of a church is called the ",
        "."
      ],
      blanks: [
        {
          expected: "Apse",
          accepted: ["apse"]
        }
      ],
      displayAnswer: "Apse",
      explanationHtml: "The apse is the semicircular far end of a church."
    },
    {
      id: 57,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Islamic architectural feature consisting of a pulpit used for the Friday sermon is called the ",
        "."
      ],
      blanks: [
        {
          expected: "Minbar",
          accepted: ["minbar"]
        }
      ],
      displayAnswer: "Minbar",
      explanationHtml:
        "The minbar is the pulpit used for the Friday sermon in a mosque."
    },
    {
      id: 58,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Gothic architectural feature consisting of an external support with a projecting element that enabled higher walls is called the ",
        "."
      ],
      blanks: [
        {
          expected: "Flying buttress",
          accepted: ["flying buttress", "flying buttresses"]
        }
      ],
      displayAnswer: "Flying buttress",
      explanationHtml:
        "This external architectural support helped Gothic buildings achieve higher and thinner walls."
    },
    {
      id: 59,
      part: "part3",
      type: "fill",
      promptParts: [
        "In Neo-Confucianism, the term ",
        " refers to the underlying principle, while ",
        " refers to vital force or energy."
      ],
      blanks: [
        {
          expected: "Li",
          accepted: ["li"]
        },
        {
          expected: "Qi",
          accepted: ["qi", "chi"]
        }
      ],
      displayAnswer: "Li; Qi",
      explanationHtml:
        "Li means underlying principle, while qi refers to vital force or energy in Neo-Confucianism."
    },
    {
      id: 60,
      part: "part3",
      type: "fill",
      promptParts: [
        "In Shiva Nataraja, the drum held in the upper right hand is called the ",
        " and symbolizes creation."
      ],
      blanks: [
        {
          expected: "Damaru",
          accepted: ["damaru"]
        }
      ],
      displayAnswer: "Damaru",
      explanationHtml: "Shiva's damaru drum symbolizes creation."
    },
    {
      id: 61,
      part: "part3",
      type: "fill",
      promptParts: [
        "The artistic movement that emphasized scientific naturalism, anatomy, geometry, and perspective during the Renaissance was associated with the rise of artists as ",
        " rather than merely skilled artisans."
      ],
      blanks: [
        {
          expected: "Intellectuals",
          accepted: ["intellectuals", "intellectual"]
        }
      ],
      displayAnswer: "Intellectuals",
      explanationHtml:
        "Renaissance artists increasingly gained recognition as intellectuals through scientific naturalism, anatomy, geometry, and perspective."
    },
    {
      id: 62,
      part: "part3",
      type: "fill",
      promptParts: [
        "The term ",
        " refers to an irregularly shaped pearl and was initially used as an insult to describe an artistic movement."
      ],
      blanks: [
        {
          expected: "Baroque",
          accepted: ["baroque", "barroco"]
        }
      ],
      displayAnswer: "Baroque",
      explanationHtml:
        "The term originally referred to an irregularly shaped pearl and was initially used as an insult."
    },
    {
      id: 63,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Japanese art movement known as ",
        ' refers to the "floating world."'
      ],
      blanks: [
        {
          expected: "Ukiyo-e",
          accepted: ["ukiyo-e", "ukiyoe", "ukiyo e"]
        }
      ],
      displayAnswer: "Ukiyo-e",
      explanationHtml:
        'This Japanese art form means "floating world" and is associated with woodblock printing.'
    },
    {
      id: 64,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Impressionist practice of painting outdoors is called ",
        "."
      ],
      blanks: [
        {
          expected: "En plein air",
          accepted: ["en plein air", "plein air"]
        }
      ],
      displayAnswer: "En plein air",
      explanationHtml:
        "This refers to painting outdoors, a practice associated with Impressionism."
    },
    {
      id: 65,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Kongo power figure known as Nkisi Nkondi was activated by a spiritual specialist called the ",
        "."
      ],
      blanks: [
        {
          expected: "Nganga",
          accepted: ["nganga"]
        }
      ],
      displayAnswer: "Nganga",
      explanationHtml:
        "The nganga is the spiritual specialist who activates the Nkisi Nkondi figure."
    },
    {
      id: 66,
      part: "part3",
      type: "fill",
      promptParts: [
        "The Cubist movement that focuses on the analysis of form between 1908 and 1912 is called ",
        " Cubism."
      ],
      blanks: [
        {
          expected: "Analytic",
          accepted: ["analytic", "analytical"]
        }
      ],
      displayAnswer: "Analytic",
      explanationHtml:
        "Analytic Cubism (1908–1912) focuses on the analysis of form."
    },
    {
      id: 67,
      part: "part3",
      type: "fill",
      promptParts: [
        "The technique introduced by Georges Braque in 1912, involving the incorporation of different materials into an artwork, is called ",
        "."
      ],
      blanks: [
        {
          expected: "Collage",
          accepted: ["collage"]
        }
      ],
      displayAnswer: "Collage",
      explanationHtml:
        "Georges Braque introduced collage in 1912, with Picasso subsequently following."
    },
    {
      id: 68,
      part: "part3",
      type: "fill",
      promptParts: [
        "The term ",
        " refers to the Surrealist method of pure psychic automatism used to access the subconscious."
      ],
      blanks: [
        {
          expected: "Automatism",
          accepted: ["automatism", "psychic automatism", "pure psychic automatism"]
        }
      ],
      displayAnswer: "Automatism",
      explanationHtml:
        "Surrealist automatism uses pure psychic expression to access the subconscious."
    },
    {
      id: 69,
      part: "part3",
      type: "fill",
      promptParts: [
        "In painting, the material responsible for holding pigment together and forming a film is called the ",
        "."
      ],
      blanks: [
        {
          expected: "Binder",
          accepted: ["binder"]
        }
      ],
      displayAnswer: "Binder",
      explanationHtml:
        "A binder holds pigment together and forms a film in painting."
    },
    {
      id: 70,
      part: "part3",
      type: "fill",
      promptParts: [
        "The painting technique that uses heated beeswax as its binder is called ",
        "."
      ],
      blanks: [
        {
          expected: "Encaustic",
          accepted: ["encaustic"]
        }
      ],
      displayAnswer: "Encaustic",
      explanationHtml:
        "Encaustic uses heated beeswax and is known for strong color and durability."
    },
    {
      id: 71,
      part: "part3",
      type: "fill",
      promptParts: [
        "The fresco technique that applies pigment mixed with water directly onto wet lime plaster, without a binder, is called ",
        "."
      ],
      blanks: [
        {
          expected: "Buon fresco",
          accepted: ["buon fresco", "true fresco"]
        }
      ],
      displayAnswer: "Buon fresco",
      explanationHtml:
        "This technique applies pigment mixed with water to wet lime plaster, allowing the paint to become part of the wall."
    },
    {
      id: 72,
      part: "part3",
      type: "fill",
      promptParts: [
        "The sculptural method in which liquid material is poured into a mold, often using the lost-wax process for bronze, is called ",
        "."
      ],
      blanks: [
        {
          expected: "Casting",
          accepted: ["casting"]
        }
      ],
      displayAnswer: "Casting",
      explanationHtml:
        "Casting involves pouring liquid material into a mold. Lost-wax casting is used for bronze sculpture."
    },
    {
      id: 73,
      part: "part3",
      type: "fill",
      promptParts: [
        "In architecture, the system consisting of posts or columns supporting horizontal beams is called ",
        "."
      ],
      blanks: [
        {
          expected: "Post and lintel",
          accepted: ["post and lintel", "post-and-lintel", "post & lintel"]
        }
      ],
      displayAnswer: "Post and lintel",
      explanationHtml:
        "This architectural system consists of vertical posts supporting horizontal beams."
    },
    {
      id: 74,
      part: "part3",
      type: "fill",
      promptParts: [
        "The history of an artwork, including who made it, who owned it, and where it has been, is known as ",
        "."
      ],
      blanks: [
        {
          expected: "Provenance",
          accepted: ["provenance"]
        }
      ],
      displayAnswer: "Provenance",
      explanationHtml:
        "Provenance documents the history and ownership of an artwork and helps establish its authenticity."
    },
    {
      id: 75,
      part: "part3",
      type: "fill",
      promptParts: [
        "The standard documentation format used in the humanities, which requires in-text citations and a bibliography or works cited, is ",
        "."
      ],
      blanks: [
        {
          expected: "MLA",
          accepted: ["mla", "modern language association", "mla format", "mla style"]
        }
      ],
      displayAnswer: "MLA",
      explanationHtml:
        "Modern Language Association (MLA) is the documentation format used in the humanities."
    }
  ]
};
