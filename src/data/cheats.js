import cheats_simflouz from "../Assets/cheats/cheats_simflouz.json";
import cheats_personnage from "../Assets/cheats/cheats_personnage.json";
import cheats_construction from "../Assets/cheats/cheats_construction.json";

// Le préfixe d'un identifiant (sf_, p_, c_) détermine sa catégorie.
export const cheatsByPrefix = {
    sf: cheats_simflouz,
    p: cheats_personnage,
    c: cheats_construction,
};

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
