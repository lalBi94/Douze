/**
 * Rend la commande d'une triche : le code, puis ses paramètres.
 * L'ordre du DOM est important : CheatMesh lit les <select> avant les <input>
 * pour construire la commande envoyée au jeu.
 *
 * Les champs stoppent la propagation du clic pour ne pas déclencher la copie
 * quand on interagit avec eux.
 */
export default function CheatCommand({ cheat }) {
    const inputs = Array.isArray(cheat.args_i) ? cheat.args_i : [];
    const options = Array.isArray(cheat.args_r) ? cheat.args_r : [];

    const stopClick = (event) => event.stopPropagation();

    if (inputs.length === 0 && options.length === 0) {
        return <code>{cheat.code}</code>;
    }

    return (
        <>
            <code>{cheat.code}</code>

            {inputs.map((value, index) => (
                <input
                    type="text"
                    placeholder={value}
                    key={index}
                    onClick={stopClick}
                />
            ))}

            {options.length > 0 && (
                <select onClick={stopClick}>
                    {options.map((value, index) => (
                        <option
                            key={index}
                            id={index}
                            value={cheat.args_r_v[index]}
                        >
                            {value}
                        </option>
                    ))}
                </select>
            )}
        </>
    );
}
