# Math Kingdom - Game Design Document

## Game Overview

**Title:** Math Kingdom
**Genre:** Strategy / Resource Management / Educational
**Target Audience:** Grades 1-2 (Ages 6-8)
**Platform:** Web (Desktop, Tablet, Mobile)
**Engine:** Phaser 3
**Development Time:** 12 weeks

**High Concept:**
Build and manage a thriving fantasy kingdom where all progress requires solving mathematics problems. Players use addition, subtraction, counting, and basic arithmetic to gather resources, construct buildings, care for citizens, and expand their realm.

---

## Core Learning Objectives

### Mathematics Standards (Grade 1-2)

**CCSS.MATH.1.OA.A.1 - Addition and Subtraction**
- Use addition and subtraction within 20 to solve word problems
- Understand situations of adding to, taking from, putting together, taking apart

**CCSS.MATH.2.OA.A.1 - One-Step Problems**
- Use addition and subtraction within 100 to solve one- and two-step word problems

**CCSS.MATH.2.NBT.A.1 - Place Value**
- Understand that three digits represent amounts of hundreds, tens, and ones

**CCSS.MATH.2.NBT.B.5 - Fluent Addition/Subtraction**
- Fluently add and subtract within 100 using strategies

**CCSS.MATH.2.MD.A.1 - Measurement**
- Measure lengths and solve problems involving addition/subtraction of lengths

**Additional Concepts:**
- Skip counting (2s, 5s, 10s)
- Number sense and comparison
- Simple multiplication readiness (repeated addition)
- Problem-solving in context

---

## Game Mechanics

### Core Loop

**Minute-to-Minute Loop:**
1. Player identifies a need (more gold, food, citizens, buildings)
2. Player initiates action (quest, building, trade)
3. Math problem presented in context
4. Player solves problem
5. Correct answer → Resource gained / Building constructed
6. Wrong answer → Encouragement, retry opportunity
7. Return to step 1

**Session-to-Session Loop:**
1. Player logs in, sees kingdom state
2. Daily quest/challenge available
3. Multiple activities available (building, questing, trading)
4. Progress toward level-up or milestone
5. Achievement notification if earned
6. Save and exit with preview of next session

### Primary Mechanics

**1. Resource Management**
- **Gold:** Primary currency, earned through quests and trade
- **Food:** Sustains citizens, produced by farms
- **Citizens:** Populate kingdom, produce passive income
- **Wood/Stone:** Building materials

**2. Building System**
- **Houses:** Increase citizen capacity (+5 citizens per house)
  - Cost: 50 gold
  - Requires: Solve 2-3 addition problems (difficulty 1-2)

- **Farms:** Produce food (+20 food per farm, +5 per day)
  - Cost: 75 gold
  - Requires: Solve 2-3 subtraction problems (difficulty 2-3)

- **Markets:** Increase gold production (+10 gold per day)
  - Cost: 100 gold
  - Requires: Solve mixed operation problems (difficulty 3)

- **Castles/Towers:** Defensive/decorative, unlock new areas
  - Cost: 200+ gold
  - Requires: Multi-step problems (difficulty 4-5)

**3. Quest System**
- **Daily Quest:** Simple challenge, high reward (50 gold, 25 XP)
- **Story Quests:** Progressive narrative unlocking new features
- **Side Quests:** Optional challenges for bonus rewards
- **Boss Quests:** Major challenges covering multiple concepts

Each quest presents 5-10 problems in thematic context.

**4. Citizen Management**
- Citizens wander kingdom
- Click citizens for interactions (give jobs, assign tasks)
- Happy citizens = more productivity
- Requires food to maintain
- Population growth through houses

**5. Trading System**
- Trade excess resources with neighboring kingdoms
- Requires calculating fair exchanges
- "If I have 100 gold and want 50 food, at 2 gold per food, how much gold will I have left?"

**6. Progression System**
- **Levels:** 1-20 (expandable)
- **XP Sources:**
  - Solving problems: 5-20 XP each (based on difficulty)
  - Completing quests: 25-100 XP
  - Building structures: 10-50 XP
  - Daily login: 10 XP

- **Level Benefits:**
  - Unlock new buildings
  - Unlock new areas of kingdom
  - Increase resource caps
  - Unlock customization options

---

## Problem Generation System

### Difficulty Scaling

**Difficulty Level 1: (Early Level 1)**
- Addition within 10 (e.g., 3 + 4 = ?)
- Subtraction within 10 (e.g., 8 - 3 = ?)
- Counting to 20
- Simple word problems

**Difficulty Level 2: (Late Level 1 / Early Level 2)**
- Addition within 20 (e.g., 12 + 7 = ?)
- Subtraction within 20 (e.g., 15 - 8 = ?)
- Skip counting by 2s, 5s
- Two-number word problems

**Difficulty Level 3: (Grade 2)**
- Addition within 50 (e.g., 25 + 18 = ?)
- Subtraction within 50 (e.g., 43 - 17 = ?)
- Two-step problems
- Place value basics

**Difficulty Level 4: (Advanced Grade 2)**
- Addition within 100
- Subtraction within 100
- Multi-step problems
- Introduction to multiplication concepts

**Difficulty Level 5: (Challenge/Preview)**
- Three-digit addition
- Complex word problems
- Early multiplication (2x, 5x, 10x)
- Pattern recognition

### Context Integration

Problems are always presented in kingdom context:

**Resource Gathering:**
- "Your farmers harvested 23 apples and 18 oranges. How much fruit total?"
- "You had 50 gold coins. You spent 23 on a new house. How many do you have left?"

**Building:**
- "A house needs 30 wood and 20 stone. You have 55 wood. After building, how much wood remains?"

**Trading:**
- "A merchant offers 3 sacks of food for 15 gold. How much is each sack?"

**Citizen Care:**
- "15 citizens live in houses and 12 live in apartments. How many citizens total?"

---

## Progression and Pacing

### Kingdom Expansion Stages

**Stage 1: Humble Village (Levels 1-5)**
- Starting castle and 3 citizens
- Build first house and farm
- Learn basic resource management
- Complete tutorial quests
- Unlock: Markets, decoration items

**Stage 2: Growing Town (Levels 6-10)**
- 5+ buildings constructed
- 20+ citizens
- Multiple resource types
- Trading unlocked
- Unlock: Walls, towers, advanced buildings

**Stage 3: Prosperous City (Levels 11-15)**
- 10+ buildings
- 50+ citizens
- Complex resource chains
- Multiple quests active simultaneously
- Unlock: Special buildings, unique decorations

**Stage 4: Grand Kingdom (Levels 16-20)**
- 20+ buildings
- 100+ citizens
- Master all math concepts for grade level
- Challenge quests available
- Unlock: Castle upgrades, neighboring lands

### Difficulty Adaptation

The game uses adaptive difficulty:
- Track player accuracy per concept
- If accuracy > 85%: Increase difficulty
- If accuracy < 60%: Decrease difficulty, offer hints
- Maintain 70-80% sweet spot for flow state

**Adaptive Problem Selection:**
```
IF player_accuracy_addition > 0.85:
    increase_difficulty(addition)
    introduce_related_concept(place_value)
ELIF player_accuracy_addition < 0.60:
    decrease_difficulty(addition)
    provide_visual_aids()
    offer_hints()
```

---

## User Interface

### HUD (Heads-Up Display)

**Top Bar:**
```
┌────────────────────────────────────────────────┐
│ 🪙 Gold: 150  🌾 Food: 75  👥 Citizens: 25    │
│ Level: 8     ⭐ XP: 450/500                    │
└────────────────────────────────────────────────┘
```

**Bottom Bar - Building Menu:**
```
┌───────────────────────────────────────────────┐
│ [🏠 House] [🌾 Farm] [🏪 Market] [⚔️ Quest]  │
│   50g        75g       100g                   │
└───────────────────────────────────────────────┘
```

**Side Panel (Expandable):**
- Quest log
- Achievement progress
- Stats overview
- Settings

### Problem Modal Design

When a problem is triggered:

```
┌─────────────────────────────────────────┐
│           🎯 MATH CHALLENGE             │
│                                         │
│  Your kingdom has 45 gold coins.        │
│  You earn 37 more from taxes.           │
│  How many gold coins do you have now?   │
│                                         │
│        45 + 37 = ?                      │
│                                         │
│  [  72  ] [  82  ] [  81  ] [  92  ]   │
│                                         │
│  [💡 Hint]            [Time: 1:23]     │
└─────────────────────────────────────────┘
```

**Answer Feedback:**
- ✅ Correct: Green flash, celebration sound, reward animation
- ❌ Incorrect: Red shake, encouraging message, retry option
- Hints available (max 3 per problem, progressively revealing)

---

## Art Style and Assets

### Visual Style
- **Theme:** Bright, colorful, welcoming fantasy
- **Style:** 2D isometric or 2.5D perspective
- **Color Palette:**
  - Primary: Warm colors (greens, yellows, browns)
  - Accents: Gold, blue, red
  - Background: Sky blue, grass green

### Asset List

**Buildings:**
- Castle (5 upgrade stages)
- Houses (3 variations)
- Farms (3 variations)
- Markets
- Walls and towers
- Decorations (trees, fountains, statues)

**Characters:**
- Citizens (male/female, various ages)
- Merchants
- Quest givers
- King/Queen character

**UI Elements:**
- Buttons (various states: normal, hover, pressed, disabled)
- Resource icons
- Modal backgrounds
- Progress bars
- Achievement badges

**Effects:**
- Particle effects (sparkles, smoke, celebration)
- Building construction animation
- Resource collection animation
- Level-up animation

### Animation Requirements
- Citizens walking (8-direction)
- Buildings being constructed
- Resource gathering
- UI button feedback
- Problem solve celebrations
- Ambient effects (flags waving, water flowing)

---

## Audio Design

### Music
- **Main Theme:** Uplifting, medieval-inspired
- **Building Mode:** Calm, focused
- **Quest Mode:** Adventurous, energetic
- **Problem Solving:** Suspenseful but encouraging
- **Victory:** Triumphant fanfare

### Sound Effects
- **UI:** Button clicks, menu opens/closes
- **Resources:** Coin collection, food harvest
- **Building:** Hammer sounds, construction
- **Success:** Chimes, celebration
- **Failure:** Gentle "try again" sound
- **Ambient:** Birds, wind, citizens chattering
- **Level Up:** Epic fanfare

### Accessibility
- All audio optional (mute buttons)
- Visual alternatives for audio cues
- Adjustable volume controls (music, SFX separately)

---

## Multiplayer/Social Features

### Friend System
- Add friends (parent-approved)
- Visit friends' kingdoms
- See friend leaderboards
- Send/receive gifts (resources)

### Collaborative Quests
- Team up with classmates
- Group problem-solving
- Shared rewards
- Class challenges

### Competitions
- Weekly kingdom competitions
- Leaderboards (XP, buildings, citizens)
- Tournament mode
- Class vs. class challenges

### Safety
- All interactions moderated
- Pre-set message templates only
- No personal information sharing
- Parent/teacher oversight dashboard

---

## Monetization (In-Game Economy)

### Free Features
- All mathematical content
- Core buildings and progression
- Basic avatar customization
- Limited decorations

### Premium Currency (Math Gems)
- Earned through play (limited)
- Purchasable (family subscription includes allotment)
- **Uses:**
  - Special decorations
  - Avatar outfits and accessories
  - Unique buildings (purely cosmetic benefits)
  - Kingdom themes

**Important:** Never gate learning content behind premium currency.

---

## Accessibility Features

### Visual
- Colorblind modes (3 types)
- High contrast mode
- Adjustable text size
- Dyslexia-friendly fonts option
- Screen reader support

### Auditory
- Captions for all audio
- Visual indicators for sound effects
- Text-to-speech for all problems

### Motor
- Keyboard navigation
- Large touch targets (min 44x44px)
- Adjustable timing (no time pressure option)
- Switch access support

### Cognitive
- Simplified language option
- Visual problem representations
- Hints and scaffolding always available
- Reduce distractions mode (minimal animations)
- Save anywhere

---

## Analytics and Data Collection

### Tracked Metrics (Privacy-Protected)

**Learning:**
- Problems attempted/correct by concept
- Time per problem
- Hints used
- Retry patterns
- Concept mastery progression

**Engagement:**
- Session length and frequency
- Features used most
- Drop-off points
- Return rate

**Game:**
- Buildings constructed
- Resources gathered
- Quests completed
- Level reached

**Adaptive:**
- Difficulty adjustments made
- Flow state indicators
- Optimal playing times
- Learning velocity

### Privacy
- All data anonymized
- Minimal collection (only what's needed)
- COPPA/FERPA compliant
- Parent access to all data
- Data export/deletion options

---

## Technical Specifications

### Platform Requirements

**Web:**
- Modern browsers (Chrome, Firefox, Safari, Edge)
- WebGL support
- Minimum 1024x768 resolution
- Responsive design (320px to 4K)

**Performance Targets:**
- 60 FPS gameplay
- < 5 second initial load
- < 1 second problem load
- Works on 3-year-old devices

### Technology Stack

**Frontend:**
- Phaser 3 game engine
- React for UI overlays
- Redux for state management
- Socket.io for multiplayer

**Backend:**
- Node.js API
- PostgreSQL database
- Redis caching
- AI/ML service for adaptive difficulty

**Hosting:**
- AWS / Azure
- CDN for asset delivery
- Geographic distribution

---

## Development Roadmap

### Phase 1: Prototype (4 weeks)
- Core game loop functional
- 5 problem types implemented
- Basic building system
- Simple UI
- 100 test problems

### Phase 2: Alpha (4 weeks)
- All core mechanics implemented
- 10 building types
- Quest system
- 500 problems
- Basic progression (Levels 1-10)
- Audio/visual polish

### Phase 3: Beta (4 weeks)
- Full content (1000+ problems)
- All 20 levels
- Multiplayer features
- Analytics integration
- Accessibility features
- Parent/teacher dashboards

### Phase 4: Launch Prep (2 weeks)
- Bug fixes
- Performance optimization
- User testing feedback implemented
- Tutorial refinement
- Marketing materials

### Post-Launch (Ongoing)
- Weekly content updates
- Seasonal events
- Feature additions based on data
- Continuous optimization

---

## Success Metrics

### Learning Outcomes
- **Target:** 30% improvement in grade-level math skills
- **Measure:** Pre/post assessment comparison
- **Benchmark:** Outperform control group by 25%

### Engagement
- **Target:** Average 20 minutes per session
- **Target:** 70% retention after 30 days
- **Target:** 4+ sessions per week

### User Satisfaction
- **Target:** NPS > 50
- **Target:** 80% of parents report positive attitude change
- **Target:** 85% of teachers recommend

### Business
- **Target:** 10% conversion rate (free to paid)
- **Target:** LTV/CAC > 3x
- **Target:** <25% annual churn

---

## Future Enhancements

### Year 2 Additions
- Grade 3 content (multiplication, division)
- New game mode: Kingdom battles (PvP)
- AR features (view kingdom in real world)
- Voice input for answers

### Year 3+ Possibilities
- VR version (immersive kingdom building)
- Physical goods (toys, books)
- TV show / content series
- Expand to other subjects
- User-generated content tools

---

## Appendix

### Sample Problems

**Example 1: Early Addition**
```
Context: Building a house
Problem: "You need 10 wood for the walls and 5 wood for the roof. How much wood total?"
Difficulty: 1
Concept: Addition within 20
Answer: 15
Wrong answers: 14, 16, 5
Hint 1: "Count the wood for walls first: 10"
Hint 2: "Now count up from 10: 11, 12, 13, 14, 15"
Hint 3: "Draw it: |||||||||| + ||||| = ?"
```

**Example 2: Subtraction**
```
Context: Trading resources
Problem: "You have 47 gold coins. You buy a farm for 28 gold. How much gold is left?"
Difficulty: 3
Concept: Subtraction within 50
Answer: 19
Wrong answers: 21, 19, 75, 20
Hint 1: "Start with 47 and subtract 28"
Hint 2: "47 - 20 = 27, then 27 - 8 = ?"
Hint 3: "Use a number line or count down"
```

**Example 3: Multi-Step**
```
Context: Resource management
Problem: "Your farms produce 15 food each day. You have 2 farms. Your citizens eat 20 food per day. After 1 day, did your food increase or decrease? By how much?"
Difficulty: 5
Concept: Multi-step, multiplication introduction
Answer: Increase by 10 (or 30 produced - 20 eaten = 10)
Wrong answers: Decrease by 10, increase by 20, increase by 5
Hint 1: "First, figure out total food produced by both farms"
Hint 2: "15 + 15 = 30 food produced"
Hint 3: "30 food made - 20 food eaten = ?"
```

---

## Conclusion

Math Kingdom transforms mathematics learning into an engaging kingdom-building adventure. By integrating mathematical problems naturally into gameplay mechanics, students practice essential skills while building something they're proud of. The adaptive difficulty ensures appropriate challenge, while the progression system maintains motivation. With robust accessibility features and comprehensive analytics, Math Kingdom serves diverse learners and provides valuable insights to parents and teachers.

**Core Philosophy:** Mathematics isn't a barrier to fun—it's the tool that unlocks it.
