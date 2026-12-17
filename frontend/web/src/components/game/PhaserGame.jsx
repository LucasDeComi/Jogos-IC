import { useEffect, useRef, useState } from "react";

import { gameRegistry } from "./gameRegistry";

export default function PhaserGame({ gameId, onResult }) {

    // Referência ao elemento HTML que receberá o Canvas
    const containerRef = useRef(null);
    const onResultRef = useRef(onResult);

    // Estado de carregamento
    const [status, setStatus] = useState("loading");

    // Mensagem de erro, caso aconteça algum problema
    const [error, setError] = useState(null);

    useEffect(() => {
        onResultRef.current = onResult;
    }, [onResult]);

    useEffect(() => {

        let gameInstance = null;
        let cancelled = false;

        // Elemento HTML que receberá o jogo
        const parent = containerRef.current;

        async function loadGame() {

            try {
                setStatus("loading");
                setError(null);

                // Procura o jogo no catálogo
                const loadModule = gameRegistry[gameId];

                if (!loadModule) {
                    throw new Error("Jogo não encontrado.");
                }

                // Importa o módulo do jogo
                const gameModule = await loadModule();

                // Verifica se o componente ainda está montado
                if (cancelled) return;

                // Inicializa o Phaser
                gameInstance = gameModule.createGame(parent, {
                    onResult: (result) => onResultRef.current?.(result)
                });

                setStatus("ready");

            } catch (error) {

                if (cancelled) return;

                console.error("Erro ao carregar jogo:", error);

                setError(error.message);
                setStatus("error");
            }
        }

        loadGame();

        // Executado quando o componente é desmontado
        return () => {

            cancelled = true;

            // Encerra o jogo e remove seu Canvas
            if (typeof gameInstance === "function") {
                gameInstance();
            } else if (gameInstance?.destroy) {
                gameInstance.destroy(true);
            }
        };

    }, [gameId]);

    return (
        <div className="phaser-game-wrapper card-game-react-host">

            {status === "loading" && (
                <p>Carregando jogo...</p>
            )}

            {status === "error" && (
                <p role="alert">{error}</p>
            )}

            {/* Espaço onde o Phaser será renderizado */}
            <div
                ref={containerRef}
                className="phaser-game-container"
            />

        </div>
    );
}