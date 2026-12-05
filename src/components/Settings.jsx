import { useState } from "react";

function Settings() {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        throw new Error("Erro de demonstração!");
    }

    return (
        <section>
            <h2>Settings</h2>

            <p>Configurações e demonstrações avançadas.</p>

            <button onClick={() => setHasError(true)}>
                Simular erro
            </button>
        </section>
    );
}

export default Settings;