import { useState } from "react";
import PhaserGame from "../components/game/PhaserGame";

function formatDuration(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function Games() {
    const [result, setResult] = useState(null);
    const theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("theme", theme);

    return (
        <main className="flex min-h-dvh flex-col items-center gap-6 bg-(--background) p-5 text-(--text) lg:flex-row lg:items-start lg:justify-center lg:gap-8">
            <section className="w-full max-w-97.5 shrink-0" aria-label="Jogo de cartas">
                <PhaserGame gameId="card-game" onResult={setResult} />
            </section>

            <aside
                className="w-full max-w-97.5 rounded-lg border border-(--border) bg-(--panel) p-5 lg:sticky lg:top-5 lg:w-85 lg:max-w-none"
                aria-labelledby="game-result-title"
                aria-live="polite"
            >
                <div className="flex items-start justify-between gap-3 border-b border-(--border) pb-4">
                    <div>
                        <h1 id="game-result-title" className="text-base font-bold text-(--title)">
                            Retorno do jogo
                        </h1>
                        <p className="mt-1 text-xs text-(--secondary)">
                            Visualização de teste, sem salvar sessão
                        </p>
                    </div>
                    <span className="rounded-md bg-(--transparent) px-2 py-1 text-xs font-semibold text-(--primary)">
                        {result ? "Concluído" : "Aguardando"}
                    </span>
                </div>

                {!result ? (
                    <p className="py-6 text-sm text-(--secondary)">
                        Finalize uma rodada para ver os dados recebidos pela página.
                    </p>
                ) : (
                    <div className="pt-4">
                        <dl className="grid grid-cols-2 gap-3">
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Modo</dt>
                                <dd className="mt-1 text-sm font-semibold">
                                    {result.mode === "order" ? "Organizar" : "Separar"}
                                </dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Total</dt>
                                <dd className="mt-1 text-sm font-semibold">{result.total}</dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Acertos</dt>
                                <dd className="mt-1 text-sm font-semibold text-(--text)">{result.correct}</dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Erros</dt>
                                <dd className="mt-1 text-sm font-semibold text-(--text)">{result.incorrect}</dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Não respondidas</dt>
                                <dd className="mt-1 text-sm font-semibold">{result.incomplete}</dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Tempo</dt>
                                <dd className="mt-1 text-sm font-semibold">
                                    {formatDuration(result.durationSeconds)}
                                </dd>
                            </div>
                            <div className="rounded-md bg-(--background) p-3">
                                <dt className="text-xs text-(--secondary)">Concluído em</dt>
                                <dd className="mt-1 text-sm font-semibold">
                                    {new Intl.DateTimeFormat("pt-BR", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        day: "2-digit",
                                        month: "2-digit"
                                    }).format(new Date(result.completedAt))}
                                </dd>
                            </div>
                        </dl>

                        <h2 className="mb-2 mt-5 text-sm font-bold text-(--title)">
                            Resultado por carta
                        </h2>
                        <ul className="max-h-72 space-y-2 overflow-y-auto">
                            {result.details.map((detail) => (
                                <li
                                    key={detail.id}
                                    className="flex items-center justify-between gap-3 rounded-md border border-(--border) px-3 py-2 text-sm"
                                >
                                    <span className="min-w-0 truncate">{detail.text}</span>
                                    <span className="shrink-0 text-xs font-semibold text-(--secondary)">
                                        {detail.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </aside>
        </main>
    );
}