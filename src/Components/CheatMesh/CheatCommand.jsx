/**
 * Rend la commande d'une triche : le code, puis ses paramètres.
 * L'ordre du DOM est important : CheatMesh lit les <select> avant les <input>
 * pour construire la commande envoyée au jeu.
 */
export default function CheatCommand({ cheat }) {
    const inputs = Array.isArray(cheat.args_i) ? cheat.args_i : [];
    const options = Array.isArray(cheat.args_r) ? cheat.args_r : [];

    if (inputs.length === 0 && options.length === 0) {
        return <code>{cheat.code}</code>;
    }

    return (
        <div className="code-spec">
            <code>{cheat.code}</code>

            {inputs.map((value, index) => (
                <input type="text" placeholder={value} key={index} />
            ))}

            {options.length > 0 && (
                <select>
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
        </div>
    );
}
