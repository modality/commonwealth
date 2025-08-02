---
geometry: margin=1in
papersize: letter
---

# Characters

## Skill

Skill starts at 1. This will increase and decrease as duels are fought.

## Attributes

Attributes are paired traits. They are determined by throwing 2d6 for the first trait, and then subtracting that value from 14 for the secondary trait. The attributes are:

Aggressive/Conservative
Strong/Quick
Worldliness/Emptiness

_NOTE: Worldliness has no mechanical effect. It exists as a hook upon which to hang future mechanics._

### Sample Characters

Skill 1, Agg-6, Con-8, Str-5, Qui-9, Wor-6, Emp-8

Skill-1, Agg-2, Con-12, Str-5, Qui-9, Wor-11, Emp-3

Skill-1, Agg-12, Con-2, Str-8, Qui-6, Wor-5, Emp-9

Skill-1, Agg-6, Con-8, Str-11, Qui-3, Wor-8, Emp-6

Skill-1, Agg-4, Con-10, Str-5, Qui-9, Wor-3, Emp-11

Skill-1, Agg-9, Con-5, Str-7, Qui-7, Wor-9, Emp-5

Skill-1, Agg-8, Con-6, Str-7, Qui-7, Wor-8, Emp-6

Skill-1, Agg-8, Con-6, Str-8, Qui-6, Wor-3, Emp-11

Skill-1, Agg-8, Con-6, Str-10, Qui-4, Wor-8, Emp-6

Skill-1, Agg-5, Con-9, Str-6, Qui-8, Wor-9, Emp-5

# Tests

To test an attribute, throw 2d6. If the value is less than or equal to the attribute, the test succeeds.

\newpage

# Gambling

Tabla is the most popular form of gambling in the Commonwealth.

To play Tabla, a player purchases Tabla Tickets, and wagers one or more of them at the table. Roll 3d6 and arrange the dice in ascending order:

| Throw              | Result                                          |
| :----------------- | ----------------------------------------------- |
| Any Two Matching   | "Dubs": Tabla Ticket                            |
| 3 Consecutive      | "Straight": Win coins equal to the high number. |
| 1 - 3 - 5          | "Oddity": Win the house's odd prize.            |
| 2 - 4 - 6          | "Evens": Win the house's even prize.            |
| All Three Matching | "Trips": Win the house's grand prize.           |

Multiple tickets can be wagered before rolling. Each additional ticket allows the re-roll of a single die. The prize is not awarded until re-rolling is finished and the result is determined. Any tickets wagered which are not spent are lost.

# Pleasure Houses

pleasures range from ludic, gastronomic, artistic, and erotic, not necessarily all are offered.

| Pleasure House       | Min. Station | Fee | Status | Notes                |
| :------------------- | ------------ | --- | ------ | -------------------- |
| The Mirror Galleries | 6            | 12  | 4      |                      |
| Dome of Delectation  | 5            | 10  | 3      | Brothel              |
| The Sixth House      | 4            | 8   | 3      |                      |
| House Chatoyant      | 3            | 6   | 2      |                      |
| Golden Galleon       | 2            | 4   | 2      |                      |
| The Pavonine Gate    | 1            | 1   | 1      |                      |
| Orchid House         | 1            | 2   | 0      | Brothel, no gambling |

| Pleasure House       | Ticket Price | Odd Prize                   | Even Prize                     | Grand Prize                        | Notes                               |
| :------------------- | ------------ | --------------------------- | ------------------------------ | ---------------------------------- | ----------------------------------- |
| The Mirror Galleries | 4c           | "Blind Eye", S6 favor       | "Ear", S7 favor                | Vizier title                       | gain status equal to largest wager  |
| Dome of Delectation  | 3c           | "Faun Games",<br>Strong +1  | "Satyricon",<br>Worldliness +1 | "King Bacchus", +15 status         | 1 status per win                    |
| The Sixth House      | 3c           | "Dreamers"<br>Emptiness +1  | "Bloodbath",<br>Aggressive +1  | "Feast of Flesh", dueling skill +1 | 1 status per win                    |
| House Chatoyant      | 2c           | "Chalcedony"<br>S3 favor    | "Sardonyx"<br>S4 favor         | "Chrysoberyl"<br>S5 favor          | 1 status per win, max 2 per visit   |
| Golden Galleon       | 2c           | "Jingle",<br>11c            | "Jangle", 12c                  | "Captain's Deed", Financial Trust  | "Straight" result payout is doubled |
| The Pavonine Gate    | 1c           | "Red Feather", 5c, S2 favor | "Yellow Feather", 5c, S2 favor | 10c, S2 favor                      | 1 status per win, max 1 per visit   |

# Dueling

Determine the relative difference in skill between combatants. This is added to your attack roll. Relative skill level can never be lower than -5 or higher than +5.

Dueling takes place over four phases.

1. Initiative
2. Maneuver
3. Attack
4. Surrender or Flee

## Initiative

Each combatant rolls 1d6 with the following modifiers. The combatant with the highest initiative can maneuver this round. If initiative is tied, neither combatant maneuvers - proceed to the Attack phase.

+2 if you lost initiative last round
-1 if you took a wound last round

## Maneuver

The combatant with initiative chooses a maneuver.

**No maneuver.** Proceed to the Attack phase.
**Charge.** Test Aggressive. On a success, use the Charge table in the Attack phase.
**Parry.** Test Conservative. On a success, you may ignore wound results from your opponent this round.
**Hew.** Test Strong. On a success, use the Hew table in the Attack phase.
**Dodge.** Test Quick. On a success, you may ignore Kill and Dismember results from your opponent this round.
**Focus.** Test Emptiness. On a success, you enter a focused state. You may add 1 to your attack roll in this round and the next. You cannot be made to flee this round.

## Attack

Both combatants throw 2d6 and add their relative skill level.

| 2d6 + rel  | Attack | Charge | Hew |
| :--------- | ------ | ------ | --- |
| 5 or less  | --     | --     | --  |
| 6          | w      | w      | --  |
| 7          | w      | w      | w   |
| 8          | ww     | ww     | ww  |
| 9          | ww     | F      | ww  |
| 10         | F      | F      | D   |
| 11         | D      | D      | K   |
| 12 or more | K      | K      | K   |

If both combatants throw the same numeric result (after adding skill level) the result is a **Clash**, ignore results from the attack table and see below. Otherwise, each combatant inflicts their result on the enemy.

**w** - The enemy receives a wound. A combatant with 5 wounds is unable to continue the fight.
**ww** - Same as above, but the enemy receives two wounds.
**F** - The enemy is frightened and forced to flee.
**D** - The enemy is dismembered. Roll on the Dismemberment table below.
**K** - The enemy is killed outright.

### Clash

In a clash each opponent tests Strong.

**If both fail** sparks fly but there is no other effect.
**If one succeeds** their opponent's weapon shatters and they are forced to surrender.
**If both succeed** their weapons shatter and the duel is considered a draw.

### Dismemberment

Dismemberment ends a duel and begins a feud. If both combatants are simultaneously dismembered and survive, the duel is considered a draw.

| 2d6   | Dismemberment          |
| :---- | ---------------------- |
| 2-3   | Cosmetic disfigurement |
| 4-5   | Arm                    |
| 6     | Eye                    |
| 7     | Hand                   |
| 8     | Foot                   |
| 9-10  | Leg                    |
| 11-12 | Head, instant death    |

## Surrender or Flee

A combatant who has taken 5 wounds is forced to surrender.

A combatant who is not forced to surrender can choose to flee, taking the appropriate consequences. If neither side has fled, surrendered or died, the combatants start a new round, rolling initiative again.

## Ending the Duel

If a combatant has killed, dismembered, or sufficiently wounded their opponent, they are naturally the victor. It is possible that both combatants flee and have to suffer the consequence, or that a combatant is victorious and is unaware because they have fled.

If both combatants have taken more than 5 wounds, the one with the fewest wounds is the victor. If the combatants are tied in wounds, the duel is considered a draw.

When the duel is finished, apply all relevant consequences.

A combatant who is victorious increases their skill by 1.
If the combatants have fought to a draw, and are not evenly matched, the one with the lesser skill increases their skill by 1.
A combatant who has fled the duel decreases their skill by 1 to a minimum of 0.
A combatant who suffers dismemberment decreases their skill by 2 to a minimum of 0. Cosmetic disfigurement does not incur this consequence.
