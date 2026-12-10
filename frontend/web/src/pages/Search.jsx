import { useContext, useId, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import Title from "../components/ui/Title"
import Subtitle from "../components/ui/Subtitle"
import Description from "../components/ui/Description"
import GameCard from "../components/ui/GameCard"
import PatientCard from "../components/ui/PatientCard"
import TherapistCard from "../components/ui/TherapistCard"
import Button from "../components/ui/Button"
import Icon from "../components/ui/Icon"
import { GameContext } from "../context/GameContext"
import { PatientContext } from "../context/PatientContext"
import { TherapistContext } from "../context/TherapistContext"
import { profileColorValues } from "../utils/colors"
import arrowIcon from "../assets/icons/arrow.svg"

const therapistTags = ["Terapeuta", "Reabilitação com jogos"]
const PAGE_SIZE = 10
const responsibleTherapists = {
  "0001": "Mariana Costa",
  "0002": "Rafael Martins",
  "0003": "Helena Almeida",
  "0004": "Daniel Ribeiro",
  "0005": "Beatriz Ferreira",
}

function normalizeSearchValue(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

function matchesSearch(values, searchTerm) {
  return !searchTerm || values.some((value) =>
    normalizeSearchValue(value).includes(searchTerm),
  )
}

function SearchResultSection({ title, items, renderItems, emptyMessage }) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const contentId = useId()

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Subtitle count={items.length}>{title}</Subtitle>
        <button
          type="button"
          aria-label={`${isExpanded ? "Recolher" : "Expandir"} seção ${title}`}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--border) transition-colors hover:bg-(--input)"
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          <Icon
            src={arrowIcon}
            size={12}
            color="var(--secondary)"
            className={`transition-transform duration-200 ${isExpanded ? "" : "rotate-180"}`}
          />
        </button>
      </div>
      {isExpanded && (
        <div id={contentId} className="flex flex-col gap-3">
          {items.length > 0 ? (
            renderItems(items.slice(0, visibleCount))
          ) : (
            <p className="text-sm text-(--secondary)">{emptyMessage}</p>
          )}
          {items.length > visibleCount && (
            <Button
              type="primary"
              className="self-center"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Carregar mais
            </Button>
          )}
        </div>
      )}
    </section>
  )
}

export default function Search() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { games } = useContext(GameContext)
  const { patients } = useContext(PatientContext)
  const { therapist } = useContext(TherapistContext)
  const searchTerm = normalizeSearchValue(searchParams.get("q")).trim()

  const matchingGames = games.filter((game) =>
    matchesSearch([
      game.name,
      game.category,
      game.skill,
      game.description,
      ...game.movementFocuses,
    ], searchTerm),
  )
  const matchingPatients = patients.filter((patient) =>
    matchesSearch([
      patient.name,
      patient.id,
      patient.diagnosis,
      patient.responsibleTherapist ?? responsibleTherapists[patient.id],
    ], searchTerm),
  )
  const matchingTherapists = matchesSearch([
    therapist.name,
    ...therapistTags,
  ], searchTerm) ? [therapist] : []
  const resultCount =
    matchingGames.length + matchingPatients.length + matchingTherapists.length

  return (
    <div className="flex flex-col gap-5">
      <section className="flex justify-between">
        <div className="flex flex-col gap-2">
          <Title>Resultados da pesquisa</Title>
          <Description>Consulte os resultados de jogos, pacientes e terapeutas.</Description>
        </div>
        <span className="self-start rounded-lg bg-(--transparent) px-2.25 py-0.75 text-xs font-semibold text-(--primary)">
          {resultCount} {resultCount === 1 ? "resultado" : "resultados"}
        </span>
      </section>
      <SearchResultSection
        key={`games-${searchTerm}`}
        title="Jogos"
        items={matchingGames}
        emptyMessage="Nenhum jogo encontrado."
        renderItems={(visibleGames) => (
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[716px]:grid-cols-2">
              {visibleGames.map((game, index) => (
                <GameCard
                  key={`${game.name}-${index}`}
                  color={game.color}
                  name={game.name}
                  description={game.description}
                  category={game.category}
                  skill={game.skill}
                  movementFocuses={[]}
                />
              ))}
            </div>
          </div>
        )}
      />
      <SearchResultSection
        key={`patients-${searchTerm}`}
        title="Pacientes"
        items={matchingPatients}
        emptyMessage="Nenhum paciente encontrado."
        renderItems={(visiblePatients) => (
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[716px]:grid-cols-2">
              {visiblePatients.map((patient, index) => (
                <PatientCard
                  key={patient.id}
                  color={profileColorValues[index % profileColorValues.length]}
                  patient={patient}
                  variant="search"
                  responsibleTherapist={patient.responsibleTherapist ?? responsibleTherapists[patient.id]}
                  showActionButton
                  actionButtonText="Solicitar transferência"
                />
              ))}
            </div>
          </div>
        )}
      />
      <SearchResultSection
        key={`therapists-${searchTerm}`}
        title="Terapeutas"
        items={matchingTherapists}
        emptyMessage="Nenhum terapeuta encontrado."
        renderItems={(visibleTherapists) => (
          <div className="flex flex-col gap-4">
            {visibleTherapists.map((resultTherapist) => (
              <TherapistCard
                key={resultTherapist.email}
                therapist={resultTherapist}
                tags={therapistTags}
                onClick={() => navigate("/app/therapist")}
              />
            ))}
          </div>
        )}
      />
    </div>
  )
}