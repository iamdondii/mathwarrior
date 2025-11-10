# Algebra Quest - Game Design Document

## Game Overview

**Title:** Algebra Quest
**Genre:** Action RPG / Puzzle / Educational
**Target Audience:** Grades 6-8 (Ages 11-14)
**Platform:** Web (Desktop, Tablet, Mobile)
**Engine:** Phaser 3 / Three.js (3D elements)
**Development Time:** 16 weeks

**High Concept:**
An action-RPG where students wield the power of algebra as a magical system. Variables become spells, equations open locked doors, functions guide navigation through mystical lands, and systems of equations combine powers for ultimate challenges. Solve algebraic challenges to progress through an epic fantasy storyline.

---

## Core Learning Objectives

### Mathematics Standards (Grades 6-8)

**CCSS.MATH.6.EE - Expressions & Equations**
- Write and evaluate expressions
- Solve one-variable equations
- Understand relationships between variables

**CCSS.MATH.7.EE - Expressions & Equations**
- Solve multi-step equations
- Solve inequalities
- Graph equations and proportional relationships

**CCSS.MATH.8.EE - Expressions & Equations**
- Work with radicals and integer exponents
- Understand proportional relationships
- Analyze and solve linear equations
- Solve systems of linear equations

**CCSS.MATH.8.F - Functions**
- Define, evaluate, and compare functions
- Model relationships with functions
- Understand rate of change and initial value

**Additional Concepts:**
- Order of operations
- Distributive property
- Combining like terms
- Slope and y-intercept
- Graphing linear equations
- Word problem translation

---

## Game Narrative

### Story Overview

**Setting:** The Realm of Mathematica, a mystical world where mathematics is the source of all magic. Ancient evils have corrupted the balance, and only Algebra Masters can restore order.

**Protagonist:** A young apprentice wizard learning the art of Algebraic Magic

**Main Quest:** Collect the Seven Variables of Power (x, y, z, a, b, c, n) scattered across the realm, defeat the Chaos Equation, and restore mathematical harmony.

**Chapters:**

1. **The Variable Village** (Tutorial, Grade 6 content)
   - Learn basic expression evaluation
   - Master one-variable equations
   - Defeat the Expression Bandits

2. **The Forest of Functions** (Grade 6-7 content)
   - Understand function notation
   - Navigate using coordinate planes
   - Battle the Function Beasts

3. **The Inequality Isles** (Grade 7 content)
   - Solve and graph inequalities
   - Cross islands using inequality solutions
   - Face the Inequality Sphinx

4. **The Graphing Gorge** (Grade 7-8 content)
   - Plot linear equations
   - Find slopes and intercepts
   - Climb the Coordinate Cliffs

5. **The Systems Sanctum** (Grade 8 content)
   - Solve systems of equations
   - Multiple solution methods
   - Defeat the Dual Dragon

6. **The Exponent Expanse** (Grade 8 content)
   - Master integer exponents
   - Work with radicals
   - Conquer the Power Tower

7. **The Chaos Equation** (Final Boss)
   - Combine all learned skills
   - Multi-step complex problems
   - Restore mathematical balance

---

## Game Mechanics

### Core Loop

**Minute-to-Minute:**
1. Explore the world
2. Encounter obstacle/enemy
3. Obstacle presents algebraic challenge
4. Solve equation/problem
5. Correct answer → Progress / Gain power
6. Wrong answer → Lose health, retry
7. Collect resources and level up

**Session-to-Session:**
1. Log in to saved game state
2. Review progress and new quests
3. Choose chapter/area to explore
4. Complete quests and challenges
5. Upgrade abilities and equipment
6. Check leaderboards and achievements
7. Save and exit with XP earned

### Combat System: **Algebraic Spellcasting**

**Spell Types Match Algebraic Concepts:**

**1. Variable Spells (Basic Attacks)**
- **Solve for X:** Basic damage spell
  - Problem: 2x + 5 = 13, solve for x
  - Damage: Based on speed and accuracy
  - Mana Cost: Low

- **Evaluate Expression:** Quick strike
  - Problem: If x = 3, evaluate 4x² - 2x + 1
  - Damage: Moderate
  - Mana Cost: Low

**2. Equation Spells (Medium Attacks)**
- **Two-Step Strike:** Moderate damage
  - Problem: 3x - 7 = 14
  - Damage: High
  - Mana Cost: Medium

- **Multi-Step Surge:** Heavy damage
  - Problem: 2(3x + 4) = 5x + 15
  - Damage: Very High
  - Mana Cost: High

**3. Function Spells (Special Abilities)**
- **Function Shield:** Defensive spell
  - Problem: f(x) = 2x + 3, find f(5)
  - Effect: Blocks next attack
  - Mana Cost: Medium

- **Rate of Change:** Speed boost
  - Problem: Calculate slope between points
  - Effect: Faster attack speed
  - Mana Cost: Medium

**4. System Spells (Ultimate Abilities)**
- **Dual Cast:** Massive damage
  - Problem: Solve system {x + y = 10, 2x - y = 5}
  - Damage: Extreme
  - Mana Cost: Very High
  - Cooldown: 30 seconds

**Combat Flow:**
```
Turn 1:
  Enemy attacks (automatic, dodgeable)
  → Player selects spell
  → Problem appears
  → Timer starts (30-60 seconds)
  → Player solves
  → Correct → Spell cast, damage dealt
  → Incorrect → Spell fizzles, lose HP
Turn 2: Repeat
```

### Exploration Mechanics

**1. Puzzle Doors**
- Locked doors throughout the world
- Each door displays an equation
- Solve to unlock and pass through
- Example: Door shows "3x - 5 = 16", solve to open

**2. Function Navigation**
- Use graphs to navigate terrain
- "Plot this function to reveal the path"
- Coordinate plane overlays the world
- Walk along the graphed line

**3. Variable Collection**
- Scattered throughout each chapter
- Guarded by mini-bosses
- Once collected, unlocks new spell category
- Seven variables = seven power types

**4. Treasure Chests**
- Contain equipment, spells, resources
- Some require solving to unlock
- Rarity: Common, Uncommon, Rare, Epic, Legendary

### Progression System

**Character Stats:**
- **Level:** 1-50
- **HP (Health Points):** Combat survivability
- **MP (Mana Points):** Spell casting resource
- **Accuracy:** Problem-solving speed bonus
- **Power:** Spell damage multiplier
- **Defense:** Damage reduction

**Leveling:**
- Earn XP through combat, quests, exploration
- Level thresholds: 100 XP per level (exponential)
- Each level grants stat points to allocate

**Equipment System:**
- **Weapon:** Staff, Wand, Tome (affects spell power)
- **Armor:** Robes, Cloaks (affects defense)
- **Accessories:** Rings, Amulets (special bonuses)
- Equipment has levels and can be upgraded

**Spell Book:**
- Learn new spells by completing chapters
- Upgrade spells with practice
- Create custom spell combinations
- Track mastery per spell type

---

## Adaptive Difficulty System

### Dynamic Problem Generation

**Player Profile Tracking:**
```javascript
{
  mastery: {
    one_step_equations: 0.85,
    two_step_equations: 0.72,
    systems: 0.45,
    graphing: 0.68
  },
  preferred_difficulty: 0.75,
  recent_accuracy: 0.78,
  time_per_problem: 28 // seconds
}
```

**Problem Selection Algorithm:**
1. Identify current concept focus
2. Check mastery level
3. Select difficulty: mastery ± 0.15 (challenge but achievable)
4. If accuracy < 60%: Provide hints, decrease difficulty
5. If accuracy > 90%: Increase difficulty, add complexity
6. Maintain flow state (70-80% success rate)

**Adaptive Features:**
- Real-time difficulty adjustment
- Concept sequencing based on prerequisites
- Hint system (progressive disclosure)
- Alternative solution methods supported
- Review sessions for struggling concepts

### Hints and Scaffolding

**Three-Tier Hint System:**

**Hint 1:** Conceptual reminder
- "Remember, to isolate x, do the inverse operation"
- "What operation is being done to x?"

**Hint 2:** Strategic guidance
- "First, subtract 5 from both sides"
- "Distribute the 2 across (3x + 4)"

**Hint 3:** Detailed walkthrough
- Step-by-step solution with explanation
- Visual representation
- Similar example worked out

**Visual Aids:**
- Equation balance scales
- Graphing calculator overlay
- Number lines
- Manipulative tools (algebra tiles)

---

## User Interface

### Main HUD

```
┌─────────────────────────────────────────────────┐
│ ♥ HP: ████████░░ 80/100   ✦ MP: ██████░░░ 60/90│
│ ⭐ Level: 12  (XP: 850/1000)                    │
│                                          🎒 INV  │
└─────────────────────────────────────────────────┘

[Minimap]    [Quest Log]    [Spell Book]    [Map]
```

### Combat UI

```
┌──────────────────────────────────────────────────┐
│          🐉 DRAGON OF DUALITY                    │
│          HP: ████████████████░░░░ 800/1000      │
├──────────────────────────────────────────────────┤
│                                                  │
│  CHALLENGE: Solve the system of equations        │
│                                                  │
│    { x + 2y = 10                                 │
│    { 3x - y = 5                                  │
│                                                  │
│  Method: [Substitution ▼]  [Get Hint 💡]        │
│                                                  │
│  x = [_____]     y = [_____]                    │
│                                                  │
│  [Submit Answer]              Time: 1:23         │
│                                                  │
└──────────────────────────────────────────────────┘
```

### Spell Selection (Combat)

```
╔══════════════════════════════════════════════╗
║  SELECT YOUR SPELL:                          ║
╟──────────────────────────────────────────────╢
║  [✨ Solve for X]        MP: 10   DMG: 50   ║
║  One-step equation                           ║
║                                              ║
║  [⚡ Two-Step Strike]   MP: 20   DMG: 100   ║
║  Two-step equation                           ║
║                                              ║
║  [🔥 Multi-Step Surge]  MP: 35   DMG: 200   ║
║  Multi-step equation                         ║
║                                              ║
║  [🛡️ Function Shield]   MP: 25   DEF: +50  ║
║  Function evaluation                         ║
╚══════════════════════════════════════════════╝
```

### Graphing Interface

```
┌────────────────────────────────────────────┐
│  GRAPH THE FUNCTION: y = 2x + 3            │
├────────────────────────────────────────────┤
│  ^                                         │
│ 10┤     •                                  │
│  9┤    •                                   │
│  8┤   •                                    │
│  7┤  •                                     │
│  6┤ •                                      │
│  5┤•                                       │
│  4┤                                        │
│  3┤•                                       │
│  2┤ •                                      │
│  1┤  •                                     │
│  0└────────────────────────────────>       │
│   0 1 2 3 4 5 6 7 8 9 10                   │
│                                            │
│  Slope: [___]  Y-Intercept: [___]         │
│  [Plot Points]  [Draw Line]  [Submit]      │
└────────────────────────────────────────────┘
```

---

## Art and Audio

### Visual Style
- **Genre:** Fantasy RPG
- **Perspective:** Top-down 2D with 3D elements
- **Style:** Vibrant, stylized, semi-realistic
- **Color Palette:**
  - Mystical purples, blues (magic theme)
  - Nature greens (forests)
  - Warm oranges, reds (action/combat)

### Character Design
- **Protagonist:** Customizable wizard
  - Gender options
  - Skin tone options
  - Hairstyle and color
  - Robes and equipment visual

- **Enemies:** Math-themed creatures
  - Expression Bandits (simple humanoids)
  - Function Beasts (animal-like)
  - Equation Elementals (energy beings)
  - Boss creatures (dragons, giants, etc.)

### Environments
- Variable Village: Medieval village
- Forest of Functions: Magical forest
- Inequality Isles: Archipelago with bridges
- Graphing Gorge: Canyon with grid patterns
- Systems Sanctum: Ancient temple
- Exponent Expanse: Tower reaching clouds
- Chaos Realm: Swirling abstract space

### UI/UX Elements
- Medieval fantasy theme for menus
- Parchment textures for dialogs
- Glowing magical effects
- Smooth transitions and animations
- Clear visual feedback

### Audio Design

**Music:**
- Exploration: Mysterious, ambient
- Combat: Intense, energetic
- Boss Battles: Epic orchestral
- Victory: Triumphant fanfare
- Villages/Safe Areas: Calm, melodic

**Sound Effects:**
- Spell casting: Magical whoosh
- Combat hits: Impact sounds
- Solving problems: Chimes, success sounds
- Footsteps, ambient nature
- UI: Menu clicks, notifications

---

## Multiplayer and Social

### Co-op Dungeons
- 2-4 player dungeons
- Collaborative problem-solving
- Shared rewards
- Voice/text chat (moderated)
- Roles: Tank, DPS, Support

### PvP Arena
- 1v1 or 2v2 battles
- Solve faster/more accurately to attack
- Ranked seasons
- Spectator mode
- Tournament events

### Guilds
- Create/join guilds (up to 50 members)
- Guild challenges and competitions
- Shared guild hall
- Guild chat (moderated)
- Cooperative guild quests

### Leaderboards
- Global rankings
- Grade-level rankings
- Concept-specific rankings
- Seasonal competitions
- Friend comparisons

---

## Content Scope

### Problem Database
- **Total Problems:** 10,000+
- **Grade 6:** 2,500 problems
- **Grade 7:** 3,500 problems
- **Grade 8:** 4,000 problems

**Problem Types:**
- One-step equations: 1,000
- Two-step equations: 1,500
- Multi-step equations: 1,200
- Inequalities: 800
- Systems of equations: 1,000
- Functions: 1,200
- Graphing: 1,000
- Exponents/radicals: 800
- Word problems: 2,500

### Quests
- **Main Story Quests:** 50
- **Side Quests:** 100+
- **Daily Quests:** Rotating selection
- **Weekly Challenges:** Special events
- **Achievement Quests:** 75+

### Locations
- 7 major zones
- 25+ sub-areas
- 15 dungeons
- 7 boss arenas
- Safe zones (villages, camps)

---

## Analytics and Assessment

### Tracked Metrics

**Learning:**
- Problems attempted/correct by concept
- Time per problem type
- Hint usage patterns
- Common errors and misconceptions
- Mastery progression over time

**Gameplay:**
- Combat effectiveness
- Spell usage frequency
- Areas explored
- Quest completion rate
- Time spent per activity

**Engagement:**
- Session duration
- Return frequency
- Feature usage
- Social interaction
- Achievements earned

### Parent/Teacher Dashboard

**Student Overview:**
- Current chapter and level
- Concepts mastered vs. in-progress
- Time spent learning
- Accuracy trends
- Recommended focus areas

**Detailed Reports:**
- Standard-by-standard progress
- Error analysis
- Comparison to grade-level benchmarks
- Growth over time graphs
- Intervention recommendations

**Teacher Tools:**
- Assign specific content
- Create custom quests
- View entire class progress
- Identify struggling students
- Export data for records

---

## Monetization

### Free Tier
- Full story campaign
- All learning content
- Basic customization
- Single-player mode

### Premium Subscription ($12.99/month)
- Exclusive cosmetic items
- Additional character slots
- Priority matchmaking
- Bonus XP (cosmetic only, doesn't affect learning)
- Access to tournaments
- Advanced analytics

### School License
- Class management tools
- Custom content creation
- Integration with LMS
- Professional development
- Pricing: Custom per school/district

**Ethical Monetization:**
- Never gate educational content
- No pay-to-win mechanics
- Cosmetic items only
- No loot boxes or gambling
- Transparent pricing

---

## Accessibility

### Visual
- Colorblind modes
- High contrast options
- Text scaling
- Screen reader support
- Customizable UI size

### Auditory
- Captions for all audio
- Visual alert alternatives
- Adjustable audio levels

### Cognitive
- Adjustable combat speed
- Pause anytime
- Save anywhere
- No time pressure mode
- Dyslexia-friendly fonts
- Simplified language option

### Motor
- Keyboard-only controls
- Controller support
- Touch/mouse options
- Adjustable sensitivity
- Switch access compatible
- One-handed mode

---

## Technical Specifications

### Performance Targets
- 60 FPS during gameplay
- < 3 second load times
- < 100ms input latency
- Support for 3-year-old devices

### Platform Support
- Web browsers (Chrome, Firefox, Safari, Edge)
- iOS app (App Store)
- Android app (Google Play)
- Chromebook optimized

### Save System
- Cloud saves (automatic)
- Multiple save slots
- Cross-platform sync
- Export save data

---

## Development Roadmap

### Phase 1: Pre-Production (4 weeks)
- Finalize design
- Create art style guide
- Prototype core combat
- Build problem generation system

### Phase 2: Vertical Slice (6 weeks)
- Complete Chapter 1
- Combat fully functional
- 500 problems implemented
- Basic UI/UX

### Phase 3: Content Development (8 weeks)
- All 7 chapters
- 5,000+ problems
- All enemy types
- Complete equipment system

### Phase 4: Polish and Testing (4 weeks)
- Bug fixes
- Balance adjustments
- User testing
- Accessibility features
- Analytics integration

### Phase 5: Soft Launch (4 weeks)
- Limited release
- Data collection
- Iterate based on feedback
- Efficacy studies

### Post-Launch
- Weekly content updates
- Seasonal events
- New chapters (DLC)
- Community features
- Continuous improvement

---

## Success Metrics

### Learning Outcomes
- **Target:** 35% improvement in algebra skills
- **Mastery:** 80% of players achieve grade-level proficiency
- **Transfer:** Improved performance on standardized tests

### Engagement
- **Sessions:** Average 30+ minutes per session
- **Frequency:** 4+ times per week
- **Retention:** 70% active after 90 days
- **Completion:** 60% complete main story

### Satisfaction
- **NPS:** > 60
- **Student Enjoyment:** 85%+ report liking the game
- **Teacher Satisfaction:** 80%+ recommend

### Business
- **Conversion:** 12% free-to-paid
- **LTV:** $400+
- **Churn:** < 20% annually

---

## Conclusion

Algebra Quest transforms abstract algebraic concepts into a tangible, engaging magical system within an epic fantasy adventure. By framing equations as spells, variables as power sources, and problem-solving as combat, students develop genuine algebraic thinking while experiencing the satisfaction of an action RPG. The adaptive difficulty ensures appropriate challenge, comprehensive analytics support learning, and accessibility features welcome all learners.

**Core Philosophy:** Algebra isn't intimidating—it's empowering. When wielded with understanding, it unlocks infinite possibilities.
