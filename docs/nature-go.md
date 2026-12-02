# Nature Go: gather the abundance, store it

> Owner's idea, 02/12/2026. Prototype inside Jardin de demain (JSON only, no heavy connection); it may become its own
> project later, fed by the Plantae API. Origin: Naturalis started as a "Pokémon Go of nature": knowing what is out there.

## Principle

- **Weekly, not daily.** The view answers: *what is abundant this week (and the next ones)?* Not a daily chase for food.
- **Gather the abundance and store it**, like the forager of the documentary who lived a year from the wild: take a lot
  when there is a lot, transform it, keep it.
- **For every item**: what is there now, what it is for, which transformation, which storage method.
- **Proof → badges**: a photo of what was gathered (and transformed) earns a badge. Later, a very basic local LLM checks
  the photo ("non, là tu mytho"). Position is possible but less accepted by users: not the default.
- **Later**: link to a step counter (energy spent for the harvest). Not now.

## Prototype scope

- `nature-go.html` (standalone, outside the menu, like jardins-vivants), data in `data/nature-go.json`.
- Week view: this week's abundance first, then the coming weeks; each species as a watercolour tile
  (`css/tile.css` + `js/aquarelle.js`, the jardins-vivants engine).
- Photo proof stored locally (no upload), shown as "badge pending check" until the LLM check exists.
- Facts (season, use, transformation, storage, confusions) come with a source; never invented.

## Owner's words (verbatim, 02/12/2026)

> J'aimerais bien avoir un nouveau projet où peut-être l'intégrer dans le jardin de demain, vu qu'on aura déjà une connexion à Plantae, API. Mais à la base, Naturalis, c'était l'idée de faire une espèce de NatureGo comme Pokémon Go, mais avec la nature. Pour savoir ce qu'il y a dehors. Un peu en mode what to scrap. Et du coup, bah, j'aimerais remettre un peu cette idée sur le devant de la scène. Donc, on pourrait prototyper ça peut-être dans le jardin de demain ou dans un nouveau projet. Mais là, pas de connectique vénère, du JSON, et ça ira très bien. L'idéal, c'est juste d'avoir un visuel, parce que ça, pour le coup, ça serait un vrai... poser. Ça serait un vrai cas d'usage.

> Je pense que c'est quelque chose qui doit être visible, pas forcément dans une logique journalière, mais plutôt dans une échelle de temps hebdomadaire. Parce que peut-être plus large, ou une autre façon de visualiser la donnée, parce que je repense au principe qu'un homme avait énoncé, qui a fait du foraging lui pour le coup, pour de vrai, pendant 1 an, et l'idée c'est de réimplémenter un peu des principes de cueillette qu'il avait, c'est-à-dire qu'en fait il cherchait plutôt à prélever l'abondance et la stocker, que tous les jours courir après la bouffe. Et du coup, nous, on veut un peu cette approche où on peut nous dire, là, il y a quoi en ce moment ? Et à quoi ça sert ? Quelle transformation on pourra en faire ? Quelle méthode de stockage, tout ça. En fait, pour chaque item, il faudra ça. Et ça se relie au compteur de pas. Pour donner une idée de la quantité d'énergie fournie pour faire l'effort ou bon, ça pour l'instant on s'en fout. Mais il faudrait un peu un système de vérification qu'on a bien fait le truc, tu vois, peut-être prendre en photo le machin et le donner et ça nous fait obtenir des badges, tu vois. Avec un LLM local très basique qui dit en mode bah non là tu mytho, tu vois, ou on peut utiliser aussi de la position. Mais ça niveau acceptation utilisateur c'est pas forcément le plus encourageant.
