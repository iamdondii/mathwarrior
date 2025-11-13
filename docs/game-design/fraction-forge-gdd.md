# Fraction Forge - Game Design Document

## Game Overview

**Title:** Fraction Forge
**Genre:** Crafting / Adventure / Puzzle / Educational
**Target Audience:** Grades 3-5 (Ages 8-11)
**Platform:** Web (Desktop, Tablet, Mobile)
**Engine:** Phaser 3 / Three.js
**Development Time:** 14 weeks

**High Concept:**
Master the art of crafting in a magical workshop where fractions, decimals, multiplication, and division are the key to creating powerful items. Players combine fractional ingredients, scale recipes using multiplication, divide resources, and manage a thriving shop using mathematical precision. Build a crafting empire while mastering intermediate mathematics.

---

## Core Learning Objectives

### Mathematics Standards (Grades 3-5)

**CCSS.MATH.3.OA - Operations & Algebraic Thinking**
- Multiplication and division within 100
- Solve two-step word problems
- Understand properties of multiplication

**CCSS.MATH.3.NF - Number & Operations - Fractions**
- Understand fractions as numbers
- Explain equivalence and compare fractions
- Generate simple equivalent fractions

**CCSS.MATH.4.NF - Fractions**
- Extend fraction equivalence and ordering
- Build fractions from unit fractions
- Add and subtract fractions with like denominators
- Multiply fractions by whole numbers
- Understand decimal notation for fractions

**CCSS.MATH.4.OA - Operations**
- Solve multi-step word problems
- Generate and analyze patterns

**CCSS.MATH.5.NF - Fractions**
- Add and subtract fractions with unlike denominators
- Multiply and divide fractions
- Apply fractions in real-world contexts

**CCSS.MATH.5.NBT - Base Ten**
- Perform operations with multi-digit numbers
- Understand place value to thousandths
- Multiply and divide decimals

**Additional Concepts:**
- Equivalent fractions
- Mixed numbers and improper fractions
- Decimal-fraction conversions
- Percentages (introduction)
- Ratios and proportions (introduction)
- Area and perimeter
- Volume
- Multi-step problem solving

---

## Game Narrative

### Story Overview

**Setting:** The mystical land of Numerica, where Master Craftspeople use mathematical precision to create magical items. The ancient Fraction Forge has been rediscovered, and only those who master fractions, decimals, and operations can unlock its true power.

**Protagonist:** An apprentice craftsperson learning the ancient arts of mathematical crafting

**Main Quest:** Become a Master Crafter by completing the Five Trials of Precision, restore the legendary Fraction Forge to its former glory, and save the kingdom from the Chaos of Imprecision.

**Chapters:**

1. **Apprentice's Workshop** (Grade 3 - Intro to Fractions & Multiplication)
   - Learn basic fractions (halves, thirds, quarters)
   - Master multiplication tables (2-12)
   - Create simple items
   - Understand equivalent fractions

2. **The Market Square** (Grade 3-4 - Division & Fraction Operations)
   - Division within 100
   - Adding/subtracting fractions (like denominators)
   - Buying and selling with fractions
   - Customer orders and satisfaction

3. **The Recipe Ruins** (Grade 4 - Decimals & Advanced Fractions)
   - Decimal notation and place value
   - Multiply fractions by whole numbers
   - Scale recipes up and down
   - Discover ancient crafting recipes

4. **The Measurement Mountains** (Grade 4-5 - Mixed Operations)
   - Add/subtract fractions (unlike denominators)
   - Multiply and divide decimals
   - Area, perimeter, volume calculations
   - Precision measurement challenges

5. **The Master's Sanctum** (Grade 5 - Fraction Mastery)
   - Multiply and divide fractions
   - Complex word problems
   - Ratios and proportions
   - Create legendary items

**Boss Challenges:**
- The Fraction Dragon (requires fraction equivalence mastery)
- The Decimal Demon (decimal operations)
- The Division Giant (complex division problems)
- The Proportion Phoenix (ratios and proportions)
- The Grand Master (all skills combined)

---

## Game Mechanics

### Core Loop

**Minute-to-Minute:**
1. Receive customer order or choose recipe
2. Gather ingredients (involves math problems)
3. Combine ingredients using fractions/decimals
4. Solve crafting problem correctly
5. Create item and earn rewards
6. Upgrade shop and unlock new recipes
7. Repeat with increasing complexity

**Session-to-Session:**
1. Check shop status and customer satisfaction
2. Review available orders and recipes
3. Complete crafting challenges
4. Upgrade equipment and expand shop
5. Unlock new areas and recipes
6. Progress toward Master Crafter rank
7. Save and plan next session goals

### Primary Mechanics

**1. Crafting System (Core Gameplay)**

**Recipe-Based Crafting:**
- Each recipe requires specific fractional amounts of ingredients
- Example: "Healing Potion requires 1/2 cup dragon's blood, 1/4 cup moonflower, 1/8 cup crystalized honey"

**Crafting Problems:**
```
Problem Type 1: Ingredient Calculation
"You need 3/4 cup of stardust. Your scoop holds 1/8 cup. How many scoops do you need?"
Answer: 6 scoops (3/4 ÷ 1/8 = 6)

Problem Type 2: Recipe Scaling
"The recipe makes 2 potions but you need 5. The recipe calls for 1/2 cup of phoenix ash. How much do you need for 5 potions?"
Answer: 1 1/4 cups (1/2 × 5/2 = 5/4 = 1 1/4)

Problem Type 3: Combining Ingredients
"You have 2/3 cup of one herb and 3/4 cup of another. How much total?"
Answer: 1 5/12 cups (2/3 + 3/4 = 8/12 + 9/12 = 17/12 = 1 5/12)
```

**2. Shop Management**

**Customer Orders:**
- NPCs request specific items
- Must be created with correct proportions
- Time-based bonuses (optional, not punitive)
- Customer satisfaction = reputation points

**Inventory System:**
- Track fractional quantities of ingredients
- Organize by category
- Purchase ingredients using gold
- Sell finished products for profit

**Upgrades:**
- Better tools (faster crafting, bonus multipliers)
- Larger shop (more customers, more storage)
- New crafting stations (unlock recipe types)
- Decorations (cosmetic, increase reputation)

**3. Ingredient Gathering**

**Mining/Harvesting:**
- Mini-games that involve math problems
- Example: "Mine 3.5 kg of iron ore" (decimal quantities)
- "Harvest 2/3 of the field" (fraction of whole)

**Trading:**
- Exchange resources with NPCs
- Requires understanding ratios and proportions
- "Trade 4 emeralds for 6 rubies. You have 10 emeralds. How many rubies can you get?"

**4. Progression System**

**Crafter Rank:**
- Apprentice → Journeyman → Expert → Master
- 50 total levels
- Each rank unlocks new recipes and areas

**XP Sources:**
- Successfully crafting items: 10-50 XP
- Perfect crafts (no mistakes): 2x XP
- Customer satisfaction bonuses: 5-25 XP
- Completing quests: 50-200 XP
- Discovering new recipes: 100 XP

**Skill Trees:**
- **Potion Mastery:** Liquid-based crafts (fractions focus)
- **Smithing:** Metal-based crafts (multiplication focus)
- **Alchemy:** Combination crafts (mixed operations)
- **Enchanting:** Magic-based crafts (decimals focus)

Each tree has 10 upgrades providing bonuses and new recipes.

**5. Recipe Discovery**

**Recipe Sources:**
- Given by quest NPCs
- Found in chests during exploration
- Purchased from traveling merchants
- Earned by leveling up
- Created through experimentation

**Recipe Complexity:**
- Level 1: 2-3 ingredients, simple fractions (1/2, 1/4)
- Level 2: 3-4 ingredients, varied fractions (1/3, 2/5)
- Level 3: 4-5 ingredients, unlike denominators
- Level 4: 5-6 ingredients, mixed numbers
- Level 5: 6+ ingredients, complex fractions + decimals

**6. Quality System**

**Crafting Quality:**
- **Perfect:** Exact measurements = 100% quality, best rewards
- **Good:** Within 10% = 80% quality, normal rewards
- **Acceptable:** Within 25% = 60% quality, reduced rewards
- **Poor:** Beyond 25% = 40% quality, minimal rewards

Teaches precision and encourages careful calculation.

**7. Competition and Challenges**

**Daily Challenges:**
- "Craft 5 healing potions using only 2 cups total of ingredients"
- "Achieve perfect quality on 3 different recipes"
- Bonus XP and rare ingredients

**Crafting Tournaments:**
- Compete against AI or other players
- Fastest accurate crafter wins
- Leaderboards and special prizes

**Guild Orders:**
- Large batch orders requiring lots of math
- "Create 12 strength potions. Each needs 2/3 cup of giant's blood. How much total?"
- High rewards, unlock special items

---

## Problem Generation System

### Difficulty Scaling

**Difficulty Level 1-2: (Grade 3 Intro)**
- Simple fractions (1/2, 1/3, 1/4)
- Multiplication within 50 (5 × 8)
- Division within 50 (24 ÷ 6)
- Visual fraction models provided

**Difficulty Level 3-4: (Grade 3-4)**
- Varied fractions (2/3, 3/5, 5/8)
- Multiplication within 100 (12 × 8)
- Division within 100 (72 ÷ 9)
- Equivalent fractions
- Adding fractions (like denominators)

**Difficulty Level 5-6: (Grade 4)**
- Mixed numbers (2 1/4, 3 2/3)
- Decimals (tenths, hundredths)
- Adding/subtracting fractions (unlike denominators)
- Multiplying fractions by whole numbers
- Multi-digit multiplication

**Difficulty Level 7-8: (Grade 4-5)**
- Complex fractions (7/12, 11/16)
- Decimals (thousandths)
- Fraction multiplication
- Decimal operations (addition, subtraction)
- Multi-step word problems

**Difficulty Level 9-10: (Grade 5 Advanced)**
- Fraction division
- Decimal multiplication and division
- Ratios and proportions
- Percentages
- Complex multi-step problems

### Context Integration

All problems presented in crafting context:

**Recipe Scaling:**
```
"This sword recipe makes 1 sword and requires 3/4 pound of iron.
You need to make 4 swords. How much iron do you need?"

Math: 3/4 × 4 = 3 pounds
```

**Ingredient Combining:**
```
"Mix 0.75 liters of water with 0.5 liters of essence.
How much total liquid?"

Math: 0.75 + 0.5 = 1.25 liters
```

**Resource Division:**
```
"You have 5/6 pound of gold to split equally among 5 rings.
How much gold per ring?"

Math: 5/6 ÷ 5 = 1/6 pound per ring
```

**Proportion Problems:**
```
"The ratio of silver to copper in this alloy is 2:3.
If you use 6 pounds of silver, how much copper do you need?"

Math: 2/3 = 6/x, so x = 9 pounds of copper
```

---

## Adaptive Difficulty System

### Real-Time Adjustment

**Tracking Metrics:**
```javascript
{
  concept_mastery: {
    fraction_addition: 0.78,
    fraction_multiplication: 0.65,
    decimal_addition: 0.82,
    division: 0.58,
    ratios: 0.45
  },
  recent_accuracy: 0.73,
  average_time_per_problem: 35, // seconds
  hints_used_ratio: 0.25
}
```

**Dynamic Recipe Selection:**
- If student struggling with fraction multiplication, offer more recipes requiring it
- If mastering decimals, introduce more complex decimal problems
- Balance between practice (known concepts) and challenge (new concepts)

**Hint System:**

**Tier 1: Visual Aid**
- Show fraction bars, pie charts, or number lines
- Provide visual representation of the problem

**Tier 2: Strategic Hint**
- "Remember, to add fractions you need a common denominator"
- "To scale a recipe, multiply each ingredient by the same factor"

**Tier 3: Step-by-Step**
- Complete walkthrough with explanation
- "Step 1: Find common denominator (12)"
- "Step 2: Convert 1/3 = 4/12 and 1/4 = 3/12"
- "Step 3: Add: 4/12 + 3/12 = 7/12"

---

## User Interface

### Main HUD

```
┌─────────────────────────────────────────────────────┐
│ 🏪 Fraction Forge                    💰 Gold: 450  │
│ ⭐ Rank: Expert (Level 18)           💎 Gems: 23   │
│ 😊 Reputation: ████████░░ 80%                      │
└─────────────────────────────────────────────────────┘

Shop View:
┌────────────┬─────────────────────────────────────┐
│ CUSTOMERS  │  CRAFTING STATION                   │
│            │                                     │
│ [👤]       │  Selected: Healing Potion           │
│ "I need a  │  ┌─────────────────────────────┐   │
│  healing   │  │ Ingredients Required:       │   │
│  potion!"  │  │ • Dragon Blood: 1/2 cup    │   │
│            │  │ • Moonflower: 1/4 cup      │   │
│ [👤]       │  │ • Honey: 1/8 cup           │   │
│ Waiting... │  │                            │   │
│            │  │ Your Inventory:            │   │
│ [👤]       │  │ • Dragon Blood: 2 1/4 cups │   │
│ Waiting... │  │ • Moonflower: 3/4 cup      │   │
│            │  │ • Honey: 1/2 cup           │   │
├────────────┤  └─────────────────────────────┘   │
│ [Recipes]  │                                     │
│ [Inventory]│  [Craft Item]  [Get Hint]          │
│ [Upgrades] │                                     │
└────────────┴─────────────────────────────────────┘
```

### Crafting Problem Modal

```
┌──────────────────────────────────────────────────┐
│        🧪 CRAFTING CHALLENGE                     │
│                                                  │
│  You need 1/2 cup of Dragon Blood.               │
│  Your measuring cup holds 1/8 cup.               │
│  How many scoops do you need?                    │
│                                                  │
│  [Visual: 1/2 cup shown as bar diagram]          │
│  [Visual: 1/8 cup scoop shown]                   │
│                                                  │
│  1/2 ÷ 1/8 = ?                                   │
│                                                  │
│  Answer: [____] scoops                           │
│                                                  │
│  Multiple Choice:                                │
│  [  2  ] [  4  ] [  6  ] [  8  ]                │
│                                                  │
│  [💡 Show Hint]          Time: 0:42              │
│  Hints Used: 0/3         Quality: Perfect 100%   │
└──────────────────────────────────────────────────┘
```

### Recipe Book

```
╔══════════════════════════════════════════════════╗
║           📖 RECIPE BOOK                         ║
╟──────────────────────────────────────────────────╢
║  Filter: [All ▼] [Potions] [Weapons] [Armor]   ║
║         [Unlocked] [Locked]                      ║
╟──────────────────────────────────────────────────╢
║                                                  ║
║  🧪 HEALING POTION        ⭐⭐⭐ (Unlocked)      ║
║  ┌────────────────────────────────────────────┐ ║
║  │ Ingredients:                               │ ║
║  │ • Dragon Blood: 1/2 cup                    │ ║
║  │ • Moonflower: 1/4 cup                      │ ║
║  │ • Crystalized Honey: 1/8 cup               │ ║
║  │                                            │ ║
║  │ Makes: 1 potion                            │ ║
║  │ Sells for: 50 gold                         │ ║
║  │ XP: 15                                     │ ║
║  │                                            │ ║
║  │ Times Crafted: 23  Perfect: 18             │ ║
║  │ [Craft Now]  [Add to Favorites]            │ ║
║  └────────────────────────────────────────────┘ ║
║                                                  ║
║  ⚔️ STEEL SWORD          ⭐⭐⭐⭐ (Unlocked)    ║
║  🛡️ IRON ARMOR          ⭐⭐⭐⭐⭐ (Locked)    ║
║                                                  ║
╚══════════════════════════════════════════════════╝
```

---

## Art and Audio

### Visual Style
- **Theme:** Fantasy workshop/market
- **Perspective:** Top-down isometric view
- **Style:** Colorful, hand-painted aesthetic
- **Color Palette:**
  - Warm workshop tones (browns, oranges, golds)
  - Magical ingredient colors (purples, blues, greens)
  - Clear UI with high contrast

### Character Design
- **Player Character:** Customizable apprentice crafter
  - Multiple outfits (unlock through progression)
  - Tool upgrades visible on character
  - Age-appropriate for 8-11 year-olds

- **NPCs:** Diverse customer base
  - Knights, wizards, farmers, nobles
  - Each with unique personalities and orders
  - Animated reactions to craft quality

### Environments
- **Starting Workshop:** Cozy, small shop
- **Expanded Workshop:** Multiple stations, decorations
- **Market Square:** Outdoor area with NPCs
- **Recipe Ruins:** Ancient exploration area
- **Mountain Crafting Halls:** Epic environments
- **Master's Sanctum:** Grand finale location

### Item Design
- **Ingredients:** Visually distinct, magical appearance
  - Glowing liquids, shimmering powders
  - Animated particle effects
  - Clear labels with quantities

- **Crafted Items:** Polished, finished products
  - Potions bubble and glow
  - Weapons shine
  - Quality indicated by visual effects

### UI/UX Elements
- **Fraction Visualizations:**
  - Pie charts for comparing fractions
  - Bar models for operations
  - Number lines for decimals
  - Measuring cups and tools

- **Animations:**
  - Smooth ingredient pouring
  - Mixing and combining effects
  - Crafting completion celebration
  - Level-up fanfare

### Audio Design

**Music:**
- **Workshop:** Calm, focused, medieval craftshop ambience
- **Market:** Lively, bustling marketplace sounds
- **Exploration:** Mysterious, adventurous
- **Crafting:** Engaging, rhythmic (timing with mixing)
- **Success:** Triumphant chimes

**Sound Effects:**
- **Crafting:** Pouring, mixing, hammering, bubbling
- **UI:** Button clicks, recipe page turns
- **Success:** Magical chime, sparkles
- **Customer:** Footsteps, coin sounds, satisfied "ahh"
- **Ambient:** Fire crackling, tools clanking

---

## Multiplayer and Social

### Cooperative Workshop
- **2-4 Players:** Manage shop together
- **Divided Roles:** Gatherer, Crafter, Seller
- **Shared Goals:** Reputation and gold pool
- **Combo Bonuses:** Work together for efficiency

### Trading Post
- **Player-to-Player Trading:** Exchange ingredients
- **Auction House:** Sell rare recipes and items
- **Gift System:** Send crafted items to friends

### Competitions
- **Crafting Competitions:** Who can craft most accurately/quickly
- **Weekly Tournaments:** Leaderboard rankings
- **Guild Challenges:** Team-based competitions

### Social Features
- **Visit Friends' Shops:** See their layouts and progress
- **Recipe Sharing:** Send recipes to friends
- **Collaborative Orders:** Big orders require teamwork

---

## Content Scope

### Problem Database
- **Total Problems:** 8,000+
- **Grade 3:** 2,000 problems
- **Grade 4:** 3,000 problems
- **Grade 5:** 3,000 problems

**Problem Types:**
- Fraction addition/subtraction: 1,500
- Fraction multiplication/division: 1,200
- Decimal operations: 1,500
- Multiplication/division: 1,200
- Mixed operations: 1,000
- Ratios/proportions: 800
- Word problems (contextual): 2,000

### Recipes
- **Tier 1 (Grade 3):** 30 recipes
- **Tier 2 (Grade 3-4):** 40 recipes
- **Tier 3 (Grade 4):** 50 recipes
- **Tier 4 (Grade 4-5):** 40 recipes
- **Tier 5 (Grade 5):** 30 recipes
- **Total:** 190+ recipes

### Quests
- **Main Story Quests:** 40
- **Side Quests:** 80
- **Daily Challenges:** Rotating
- **Achievement Quests:** 60

### Locations
- 5 major zones
- 15 sub-areas
- 8 special event areas
- Multiple shop upgrade tiers

---

## Analytics and Assessment

### Tracked Learning Metrics

**Concept Mastery:**
- Individual fraction operations (add, subtract, multiply, divide)
- Decimal operations
- Multiplication fluency
- Division accuracy
- Word problem success rate
- Time to solution

**Common Errors:**
- Denominator mistakes
- Improper simplification
- Decimal place errors
- Operation selection errors

**Progress Indicators:**
- Problems attempted vs. solved
- Perfect crafts (no hints, first try)
- Improvement over time
- Concept progression

### Parent/Teacher Dashboard

**Student Overview:**
- Current rank and level
- Recipes mastered
- Concept mastery breakdown
- Time spent learning
- Shop success metrics

**Detailed Analytics:**
- Grade 3-5 standard coverage
- Strength and growth areas
- Recommendations for practice
- Comparison to benchmarks
- Error pattern analysis

**Teacher Tools:**
- Assign specific recipes (target concepts)
- Create custom crafting challenges
- View entire class progress
- Intervention alerts for struggling students

---

## Accessibility Features

### Visual
- **Fraction Representations:** Multiple formats (bars, circles, numbers)
- **High Contrast Mode:** For visibility
- **Colorblind Safe:** All information conveyed without color alone
- **Text Scaling:** Adjustable for readability
- **Screen Reader:** Full support

### Auditory
- **Captions:** All dialogue and instructions
- **Visual Alerts:** Alternative to audio cues
- **Text-to-Speech:** Read all problems aloud

### Cognitive
- **Adjustable Difficulty:** Independent of grade level
- **No Time Pressure Mode:** Remove timers
- **Calculator Option:** For checking work
- **Simplified Language:** Age-appropriate text
- **Save Anywhere:** No lost progress

### Motor
- **Multiple Input Methods:** Mouse, keyboard, touch, controller
- **Large Buttons:** Easy to click/tap
- **No Precision Requirements:** Generous hit boxes
- **One-Handed Mode:** Alternative control scheme

---

## Monetization

### Free Tier
- Full learning content (all recipes unlockable through play)
- Core crafting mechanics
- Basic shop customization
- Single-player mode

### Premium Subscription ($9.99/month)
- Exclusive cosmetic recipes (no learning advantage)
- Premium shop themes and decorations
- Additional character customization
- Bonus daily challenges (optional)
- Priority customer support
- Ad-free experience

### School License
- Classroom management tools
- Custom recipe creation for teachers
- Advanced analytics
- Professional development
- Integration with LMS

**Ethical Promise:**
- No learning content behind paywall
- No pay-to-win
- No loot boxes
- Transparent pricing

---

## Technical Specifications

### Performance Targets
- 60 FPS during crafting
- < 3 second load times
- < 100ms input latency
- Works on 3-year-old devices

### Platform Support
- Web browsers (Chrome, Firefox, Safari, Edge)
- iOS and Android apps
- Chromebook optimized
- Works offline (PWA)

### Save System
- Cloud saves (automatic)
- Cross-platform sync
- Export progress
- Multiple save slots

---

## Development Roadmap

### Phase 1: Pre-Production (3 weeks)
- Finalize design
- Create art assets pipeline
- Prototype crafting mechanics
- Build fraction problem generator

### Phase 2: Core Development (5 weeks)
- Chapters 1-2 complete
- Basic crafting functional
- 2,000 problems implemented
- Shop management system

### Phase 3: Content Expansion (4 weeks)
- Chapters 3-5
- All 190 recipes
- 8,000+ problems
- Multiplayer basics

### Phase 4: Polish (2 weeks)
- Bug fixes
- Balance tuning
- Accessibility features complete
- Analytics integration

### Post-Launch
- Weekly new recipes
- Seasonal events
- Community features
- Continuous content updates

---

## Success Metrics

### Learning Outcomes
- **Target:** 40% improvement in fraction/decimal skills
- **Mastery:** 75% achieve grade-level proficiency
- **Retention:** 80% retain knowledge after 3 months

### Engagement
- **Sessions:** 25+ minutes average
- **Frequency:** 4+ times per week
- **Retention:** 65% active after 60 days
- **Completion:** 50% complete all 5 chapters

### Satisfaction
- **Student Enjoyment:** 85%+ like the game
- **Parent Approval:** 80%+ see improvement
- **Teacher Recommendation:** 75%+ recommend

---

## Conclusion

Fraction Forge transforms abstract fraction and decimal concepts into tangible, engaging crafting mechanics. By framing mathematical precision as the key to successful crafting, students develop genuine number sense while experiencing the satisfaction of building a thriving shop. The adaptive system ensures appropriate challenge, comprehensive analytics support learning, and accessibility features welcome all learners.

**Core Philosophy:** Mathematics isn't just about getting the right answer—it's about precision, creativity, and mastery. When fractions and decimals become the tools of creation, students see their true power and beauty.

---

**Version:** 1.0
**Last Updated:** November 2024
**Status:** Ready for Development
