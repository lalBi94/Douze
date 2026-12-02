import { cheatCategories } from "./cheats";

// Normalise accents, casse et ponctuation : "Compétence" -> "competence".
const normalize = (text) =>
    String(text ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

const stopWords = new Set(
    "a au aux avec ce ces cet cette dans de des du en et la le les leur lui ma mais me mes moi mon ne nos notre nous on ou par pas pour que quel quelle quels quelles qui sa sans se ses son sur ta te tes toi ton tu un une vos votre vous the an of for with to in on my me how where is are i want find please".split(
        " "
    )
);

// Quelques variantes utiles, en plus des mots présents dans les données.
const aliases = {
    argent: "simflouz",
    fric: "simflouz",
    thune: "simflouz",
    monnaie: "simflouz",
    money: "simflouz",
    skills: "competence",
    skill: "competence",
    job: "metier",
    jobs: "metier",
    career: "metier",
    carriere: "metier",
    carrieres: "metier",
    apparence: "skin",
    sommeil: "someil",
    immortalite: "immortel",
    immortal: "immortel",
    deco: "objet",
    decoration: "objet",
    bills: "facture",
};

// Mots-clés spécifiques à une triche (en plus du titre, du code et de la desc).
const extraKeywords = {
    sf_mother_lode: "argent simflouz",
    sf_rose_bud: "argent simflouz",
    sf_money: "argent fric thune monnaie budget",
    sf_autopay: "facture factures bills",
    sf_freehouse: "maison maisons immobilier gratuit",
    p_nopain: "faim sommeil besoins energie hygiene commodites",
    p_nopainfor: "faim sommeil besoins energie hygiene commodites",
    p_satisfyP: "points satisfaction aspiration",
    p_godmode: "immortel immortalite mort deces",
    p_skills: "competence competences skill skills aptitude niveau",
    p_aspiration_skills: "aspiration aspirations trait traits recompense",
    p_add_metiers: "metier metiers carriere carrieres job travail",
    p_promote: "promotion metier carriere travail",
    p_reset: "bug reset debloquer sims",
    p_modify_skin: "skin apparence physique visage corps",
    c_supperposition: "objet objets superposition decoration",
    c_unlck_hidden_content: "objet objets debloquer cache boutique",
};

// Une seule substitution, suppression, insertion ou inversion adjacente.
function nearWord(left, right) {
    if (left === right) return true;
    if (left.length < 4 || Math.abs(left.length - right.length) > 1)
        return false;

    if (left.length === right.length) {
        const differences = [];

        for (let index = 0; index < left.length; index += 1) {
            if (left[index] !== right[index]) differences.push(index);
        }

        if (differences.length <= 1) return true;

        const [first, second] = differences;

        return (
            differences.length === 2 &&
            second === first + 1 &&
            left[first] === right[second] &&
            left[second] === right[first]
        );
    }

    const shorter = left.length < right.length ? left : right;
    const longer = left.length < right.length ? right : left;
    let shortIndex = 0;
    let longIndex = 0;

    while (shortIndex < shorter.length && longIndex < longer.length) {
        if (shorter[shortIndex] === longer[longIndex]) {
            shortIndex += 1;
            longIndex += 1;
        } else {
            longIndex += 1;
            if (longIndex - shortIndex > 1) return false;
        }
    }

    return true;
}

const pages = [
    {
        key: null,
        route: "/Simflouz",
        title: "Simflouz",
        category: "Page",
        description: "Argent, factures et maisons gratuites.",
        keywords: "simflouz argent page",
    },
    {
        key: null,
        route: "/Personnage",
        title: "Personnage",
        category: "Page",
        description: "Besoins, compétences, métiers et aspirations.",
        keywords: "personnage sims competences metiers aspirations page",
    },
    {
        key: null,
        route: "/Construction",
        title: "Construction",
        category: "Page",
        description: "Objets, superposition et contenu caché.",
        keywords: "construction objet objets superposition page",
    },
    {
        key: null,
        route: "/Like",
        title: "Favoris",
        category: "Page",
        description: "Les commandes que vous avez enregistrées.",
        keywords: "favoris like coeur page",
    },
];

export const searchPages = pages;

const entries = [
    ...pages.map((page) => ({ ...page, code: "", fuzzy: page.keywords })),
    ...cheatCategories.flatMap((category) =>
        Object.entries(category.data).map(([key, cheat]) => {
            const specific = extraKeywords[key] || "";

            return {
                key,
                route: category.route,
                title: cheat.title || key,
                category: category.label,
                code: cheat.code || "",
                description: cheat.desc || "",
                keywords: [
                    category.label,
                    specific,
                    ...(cheat.args_i || []),
                    ...(cheat.args_r || []),
                ]
                    .filter(Boolean)
                    .join(" "),
                // Les valeurs des listes déroulantes servent à la recherche
                // exacte, mais pas aux corrections de fautes (trop bruyantes).
                fuzzy: [category.label, specific].filter(Boolean).join(" "),
            };
        })
    ),
];

const index = entries.map((entry, position) => {
    const titleText = normalize(entry.title);
    const codeText = normalize(entry.code);
    const keywordText = normalize(
        `${entry.keywords} triche triches code codes commande commandes sims 4`
    );
    const bodyText = normalize(entry.description);

    return {
        ...entry,
        titleText,
        codeText,
        keywordText,
        bodyText,
        words: [
            ...new Set(
                `${titleText} ${normalize(entry.fuzzy || "")}`.split(" ")
            ),
        ],
        position,
    };
});

/**
 * Recherche locale et déterministe dans les triches et les pages.
 * Tous les mots de la requête doivent correspondre ; les titres et les codes
 * pèsent plus que les descriptions.
 */
export function searchSite(query, limit = 10) {
    const normalized = normalize(query).slice(0, 120);
    const terms = [
        ...new Set(
            normalized
                .split(" ")
                .filter((word) => word && !stopWords.has(word))
        ),
    ].slice(0, 8);

    if (terms.length === 0) return [];

    const results = [];

    for (const entry of index) {
        let score = 0;
        let matched = 0;

        if (entry.titleText === normalized) score += 60;
        else if (entry.titleText.includes(normalized)) score += 35;

        if (entry.codeText === normalized) score += 45;
        else if (entry.codeText.includes(normalized)) score += 20;

        for (const term of terms) {
            const variants = [term, aliases[term]].filter(Boolean);

            if (variants.some((word) => entry.titleText.includes(word))) {
                score += 15;
                matched += 1;
            } else if (variants.some((word) => entry.codeText.includes(word))) {
                score += 14;
                matched += 1;
            } else if (
                variants.some((word) => entry.keywordText.includes(word))
            ) {
                score += 8;
                matched += 1;
            } else if (variants.some((word) => entry.bodyText.includes(word))) {
                score += 3;
                matched += 1;
            } else if (entry.words.some((word) => nearWord(term, word))) {
                score += 4;
                matched += 1;
            }
        }

        if (matched === terms.length) {
            results.push({ ...entry, score });
        }
    }

    return results
        .sort(
            (left, right) =>
                right.score - left.score ||
                left.title.localeCompare(right.title, "fr") ||
                left.position - right.position
        )
        .slice(0, limit);
}
