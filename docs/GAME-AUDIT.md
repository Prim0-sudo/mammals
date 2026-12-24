# Game audit: Mammals

25 December 2026. Each finished game as a child would meet it: things that make no sense in the real world, unfair answers, dead ends and unclear goals. Problem first, then the fix. The new-idea games (`src/pilots/`) are not covered.

- **Fixed**: a plain bug, fixed and committed on 25 December. Not pushed yet.
- **For the owner**: a design change. It waits for a yes.

How it was checked: every topic game's rules and screen code were read, the rounds were made 1,500 times a level in code, and the changed games were run on screen at tablet or phone size. The Sort It sets were read, and a helper read the quiz questions. This is not a play-through with children.

## First to decide

1. **Home Before Dark:** badgers, bats and foxes are sent home when they would really be setting out.
2. **Mammal Check-up, Hard:** Milk or Hair settles every card.

## Home Before Dark

| Problem | Fix | State |
| --- | --- | --- |
| A pine marten could be marked wrong for a drey. Real ones often rest in old squirrel dreys. | Pine martens never come when both homes are on the board. | Fixed |
| One animal with two homes kept a whole home off the board, so some homes came up much less than others. | A home is left out only if none of its animals fit. | Fixed |
| Badgers, bats and foxes wake at dusk, but the game sends them home before dark. | Turn it round for them: day animals go in, night animals come out. | For the owner |
| Animals are sent home by switches at forks in a path, like trains. Real animals choose their own way. (The Birds audit says the same of Fly Home.) | Let the child guide the animal itself, or call it a maze. | For the owner |
| One board can hold a polar bear, a hyena and a British badger. | Keep each board to one part of the world. | For the owner |

## Nursery Round-up

| Problem | Fix | State |
| --- | --- | --- |
| A baby rabbit is also called a kitten, so "kitten" could fairly go to the rabbit. | The rabbit and the word "kitten" never meet in one round. | Fixed |
| On Hard, "kit" sounds like the cat's baby and "hoglet" like the pig's. | Nothing to change: the rabbit and the hedgehog stand with their own babies. | Sound |

## Mammal Check-up

| Problem | Fix | State |
| --- | --- | --- |
| On Hard one check is allowed, and Milk or Hair always settles it. A child who learns that has nothing left to work out. | Offer a different pair of checks on each card. | For the owner |

## Otter Dive

| Problem | Fix | State |
| --- | --- | --- |
| Eating a mussel makes the otter faster. This is make-believe. | Give extra breath, or simply more points. | For the owner |

## Burrow Dash

| Problem | Fix | State |
| --- | --- | --- |
| Pressing Hide at the warning, before a burrow is near, only says there is no burrow. | Remember the press and hide at the next burrow. | For the owner |

## Bat Night Hunt and Sort It

No faults found. Bat Night Hunt is true to life: moths and owls show when an echo finds them. The hiding fault from Turtle Tide is not in any Mammals game. In Sort It, animals that live on land and in water are left out.

## Quiz

153 questions read.

| Problem | Fix | State |
| --- | --- | --- |
| "Which order is a mammal's life cycle?" had three right answers. The two wrong ones were the same circle started at another point. | The wrong choices now run backwards. | Fixed |
| "Which of these mammals is endangered?" had the rabbit as a wrong answer, but wild European rabbits are listed as endangered in their home range. This is from memory, not looked up. | The choice is now the cow. | Fixed |
| "Which of these mammals is endangered?" shows a picture of the tiger, which gives the answer away. | Show no picture. | For the owner |
