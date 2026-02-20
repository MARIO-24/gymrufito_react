import { useState, useEffect } from "react";

function ThemeSwitcher() {
    const [modoOscuro, setModoOscuro] = useState(false);

    useEffect(() => {
        if (modoOscuro) document.body.classList.add("dark-mode");
        else document.body.classList.remove("dark-mode");
    }, [modoOscuro]);

    return (
        <div>
            <label>
                <input
                    type="checkbox"
                    checked={modoOscuro}
                    onChange={() => setModoOscuro(!modoOscuro)}
                /> Modo Oscuro
            </label>
        </div>
    );
}

export default ThemeSwitcher;