import cheats_simflouz from "../Assets/cheats/cheats_simflouz.json";
import cheats_personnage from "../Assets/cheats/cheats_personnage.json";
import cheats_construction from "../Assets/cheats/cheats_construction.json";

// Une catégorie = un préfixe d'identifiant (sf_, p_, c_), une route et un JSON.
export const cheatCategories = [
    {
        prefix: "sf",
        route: "/Simflouz",
        label: "Simflouz",
        data: cheats_simflouz,
    },
    {
        prefix: "p",
        route: "/Personnage",
        label: "Personnage",
        data: cheats_personnage,
    },
    {
        prefix: "c",
        route: "/Construction",
        label: "Construction",
        data: cheats_construction,
    },
];

export const cheatsByPrefix = Object.fromEntries(
    cheatCategories.map((category) => [category.prefix, category.data])
);

/**
 * Retrouve une triche depuis son identifiant complet (ex. "sf_money").
 * Retourne null si l'identifiant est inconnu, pour ignorer un favori obsolète.
 */
export function findCheat(key) {
    if (typeof key !== "string") return null;

    const prefix = key.split("_")[0];
    const group = cheatsByPrefix[prefix];

    return group && group[key] ? group[key] : null;
}

/**
 * Retrouve la catégorie (route, label) d'une triche depuis son identifiant.
 * Retourne null si le préfixe est inconnu.
 */
export function findCheatCategory(key) {
    if (typeof key !== "string") return null;

    const prefix = key.split("_")[0];

    return (
        cheatCategories.find((category) => category.prefix === prefix) ?? null
    );
}
