import { useContext, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { PatientContext } from "../context/PatientContext"
import { GameContext } from "../context/GameContext"
import Title from "../components/ui/Title"
import Subtitle from "../components/ui/Subtitle"
import Description from "../components/ui/Description"
import Button from "../components/ui/Button"
import PatientCard from "../components/ui/PatientCard"
import Panel from "../components/ui/Panel"
import PanelHeader from "../components/ui/PanelHeader"
import NotificationCard from "../components/ui/NotificationCard"
import TableHeaderCell from "../components/ui/TableHeaderCell"
import { findNoteForSession } from "../utils/sessionNotes"
import { formatDate, formatTime } from "../utils/formatDates"
import { profileColorValues } from "../utils/colors"
import nextPageIcon from "../assets/icons/nextPage.svg"
import session from "../assets/icons/session.svg"
import bell from "../assets/icons/bell.svg"
import gameIcon from "../assets/icons/game.svg"

const notifications = [
    {
        id: "request-sent",
        title: "Solicitação enviada",
        description: "Seu pedido sobre o Paciente 2 foi encaminhado a Rafael Lima.",
        status: "Em análise",
    },
    {
        id: "request-received",
        title: "Solicitação recebida",
        description: "Rafael Lima solicitou a transferência do Paciente 1.",
        status: "Aguardando resposta",
    },
    {
        id: "request-updated",
        title: "Solicitação atualizada",
        description: "A solicitação referente ao Paciente 3 foi aprovada.",
        status: "Aprovada",
    },
]

export default function Home() {
    const { patients } = useContext(PatientContext)
    const { findGame } = useContext(GameContext)
    const navigate = useNavigate()
    const patientScrollerRef = useRef(null)
    const [hasPatientOverflow, setHasPatientOverflow] = useState(false)

    useEffect(() => {
        const scroller = patientScrollerRef.current
        if (!scroller) return undefined

        const updateOverflow = () => {
            setHasPatientOverflow(scroller.scrollWidth > scroller.clientWidth)
        }
        const resizeObserver = new ResizeObserver(updateOverflow)

        updateOverflow()
        resizeObserver.observe(scroller)

        return () => resizeObserver.disconnect()
    }, [patients.length])

    const unannotatedSessions = patients
        .flatMap((patient) =>
            (patient.games ?? []).flatMap((patientGame) =>
                (patientGame.sessions ?? []).map((session, index) => ({
                    patient,
                    gameId: patientGame.gameId,
                    game: findGame(patientGame.gameId),
                    session,
                    sessionId: session.id ?? index,
                    note: findNoteForSession(patientGame.notes ?? [], session),
                })),
            ),
        )
        .filter(({ note }) => !note)
        .sort(
            (first, second) =>
                new Date(second.session.dateTime).getTime() -
                new Date(first.session.dateTime).getTime(),
        )
        .slice(0, 4)

    function openSessionForEditing(record) {
        const searchParams = new URLSearchParams({
            game: String(record.gameId),
            session: String(record.sessionId),
            edit: "true",
        })

        navigate(`/app/patients/${encodeURIComponent(record.patient.id)}?${searchParams}#clinical-notes`)
    }

    return (
        <div className="flex flex-col gap-6">
            <section className="flex flex-col gap-2">
                <Title>Visão geral</Title>
                <Description>Acompanhe pacientes, sessões sem anotação e solicitações da equipe.</Description>
            </section>
            <section className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                        <Subtitle>Pacientes</Subtitle>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--transparent) text-xs font-semibold text-(--primary)">{patients.length}</span>
                    </div>
                    <Button
                        type="edit"
                        className="flex-row-reverse bg-(--panel)"
                        icon={nextPageIcon}
                        onClick={() => navigate("/app/patients")}
                    >
                        Ver todos os pacientes
                    </Button>
                </div>
                <div ref={patientScrollerRef} className="flex w-full items-stretch gap-4 overflow-x-auto pb-2">
                    {patients.length > 0 ? patients.map((patient, index) => (
                        <div key={patient.id} className="grid w-[85vw] max-w-90 shrink-0">
                            <PatientCard
                                color={profileColorValues[index % profileColorValues.length]}
                                patient={patient}
                                onClick={() => navigate(`/app/patients/${patient.id}`)}
                            />
                        </div>
                    )) : (
                        <p className="text-sm text-(--secondary)">Nenhum paciente cadastrado.</p>
                    )}
                </div>
                {hasPatientOverflow && (
                    <span className="text-xs text-(--secondary)">Role horizontalmente para ver todos os pacientes.</span>
                )}
            </section>
            <section className="flex flex-col gap-5 lg:flex-row lg:items-start">
                <Panel className="flex min-w-0 flex-col gap-3 p-5 lg:flex-[3_1_0%]">
                    <PanelHeader
                        title="Sessões sem anotação"
                        subtitle="Mais recentes primeiro"
                        icon={session}
                    />
                    <div className="w-full min-w-0">
                        <table className="w-full table-fixed border-separate border-spacing-y-2">
                            <colgroup>
                                <col className="w-1/2" />
                                <col className="w-[28%]" />
                                <col className="w-[22%]" />
                            </colgroup>
                            <thead>
                                <tr>
                                    <TableHeaderCell className="rounded-l-lg bg-(--background) px-1.5 py-2 text-[10px] sm:px-3 sm:text-[13px]">
                                        Jogo e paciente
                                    </TableHeaderCell>
                                    <TableHeaderCell className="bg-(--background) px-1.5 py-2 text-[10px] sm:px-3 sm:text-[13px]">
                                        Data
                                    </TableHeaderCell>
                                    <TableHeaderCell className="rounded-r-lg bg-(--background) px-1.5 py-2 text-[10px] sm:px-3 sm:text-[13px]">
                                        Hora
                                    </TableHeaderCell>
                                </tr>
                            </thead>
                            <tbody>
                                {unannotatedSessions.map((record) => {
                                    const gameTitle = record.game?.name ??
                                        `Jogo ${Number(record.gameId) + 1}`
                                    const sessionDate = new Date(record.session.dateTime)

                                    return (
                                        <tr
                                            key={`${record.patient.id}-${record.gameId}-${record.sessionId}`}
                                            tabIndex={0}
                                            aria-label={`Editar sessão de ${gameTitle} para ${record.patient.name}`}
                                            onClick={() => openSessionForEditing(record)}
                                            onKeyDown={(event) => {
                                                if (event.key === "Enter" || event.key === " ") {
                                                    event.preventDefault()
                                                    openSessionForEditing(record)
                                                }
                                            }}
                                            className="cursor-pointer transition-colors hover:bg-(--transparent) focus-visible:outline-2 focus-visible:outline-(--link)"
                                        >
                                            <td className="rounded-l-lg border-b border-(--border) px-1.5 py-2.5 sm:px-3">
                                                <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
                                                    <span
                                                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9"
                                                        style={{ backgroundColor: record.game?.color ?? "var(--transparent)" }}
                                                    >
                                                        <img src={gameIcon} alt="" className="h-4 w-4 sm:h-5 sm:w-5" />
                                                    </span>
                                                    <span className="flex min-w-0 flex-col">
                                                        <span className="truncate text-[11px] font-bold text-(--text) sm:text-sm">
                                                            {gameTitle}
                                                        </span>
                                                        <span className="truncate text-[10px] text-(--secondary) sm:text-xs">
                                                            {record.patient.name}
                                                        </span>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="border-b border-(--border) px-1.5 py-2.5 text-[10px] leading-tight text-(--secondary) sm:px-3 sm:text-sm">
                                                {formatDate(sessionDate)}
                                            </td>
                                            <td className="rounded-r-lg border-b border-(--border) px-1.5 py-2.5 text-[10px] leading-tight text-(--secondary) sm:px-3 sm:text-sm">
                                                {formatTime(sessionDate)}
                                            </td>
                                        </tr>
                                    )
                                })}
                                {unannotatedSessions.length === 0 && (
                                    <tr>
                                        <td colSpan={3} className="px-3 py-6 text-center text-sm text-(--secondary)">
                                            Não há sessões sem anotação.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        <span className="text-xs text-(--secondary)">Prévia com sessões do histórico sem anotação correspondente na amostra.</span>
                    </div>
                </Panel>
                <Panel className="flex w-full min-w-0 flex-col gap-3 p-5 lg:flex-[2_1_0%]">
                    <PanelHeader
                        title="Notificações"
                        subtitle="Solicitações e atualizações entre terapeutas"
                        icon={bell}
                    />
                    <div className="flex max-h-72 flex-col gap-3 overflow-y-auto pr-1">
                        {notifications.map((notification) => (
                            <NotificationCard
                                key={notification.id}
                                title={notification.title}
                                description={notification.description}
                                status={notification.status}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-(--secondary)">Exemplos ilustrativos de notificações.</span>
                </Panel>
            </section>
        </div>
    )
}
