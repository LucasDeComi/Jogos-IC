import Panel from "./Panel";
import PatientCardItem from "./PatientCardItem";
import calendar from "../../assets/icons/calendar.svg";
import diagnostic from "../../assets/icons/diagnostic.svg";
import clock from "../../assets/icons/clock.svg";
import userIcon from "../../assets/icons/userIcon.svg";
import { formatDate } from "../../utils/formatDates";
import ProfilePicture from "./ProfilePicture";
import Button from "./Button";

export default function PatientCard({
  color,
  patient,
  onClick,
  onActionClick,
  showActionButton = false,
  actionButtonText = "",
  actionDescription = "",
  variant = "default",
  responsibleTherapist = null,
}) {
  const { id, name } = patient;
  const latestSession = (patient.games ?? [])
    .flatMap((game) => game.notes ?? [])
    .reduce(
      (latest, note) =>
        !latest || note.dateTime > latest ? note.dateTime : latest,
      null,
    );

  const isClickable = typeof onClick === "function";

  return (
    <Panel
      className={`flex min-w-0 flex-col gap-5 p-4 sm:p-5 lg:p-6 ${
        isClickable ? "cursor-pointer transition-colors duration-200 hover:bg-(--input)" : ""
      }`}
      onClick={onClick}
    >
      <section className="flex items-center gap-2">
        <ProfilePicture
          name={name}
          backgroundColor={color}
          textColor="white"
          className="h-10 w-10 font-[Onest] text-sm sm:h-11 sm:w-11"
        />
        <div className="flex flex-col justify-center">
          <h4 className="text-[15px] font-bold text-(--text) sm:text-[16px]">{name}</h4>
          <span className="text-xs text-(--secondary)">Prontuário {id}</span>
        </div>
      </section>
      <hr />
      {variant === "search" ? (
        <section
          className={`grid w-full ${responsibleTherapist ? "grid-cols-2" : "grid-cols-1"} items-start gap-x-3 gap-y-4`}
        >
          <PatientCardItem
            icon={calendar}
            title="IDADE"
            value={`${patient.getAge()} anos`}
          />
          {responsibleTherapist && (
            <PatientCardItem
              icon={userIcon}
              title="TERAPEUTA RESPONSÁVEL"
              value={responsibleTherapist}
            />
          )}
        </section>
      ) : (
        <section className="grid grid-cols-2 items-start gap-x-3 gap-y-4 sm:flex sm:justify-between sm:items-center">
          <PatientCardItem
            icon={calendar}
            title="IDADE"
            value={`${patient.getAge()} anos`}
          />
          <PatientCardItem
            icon={diagnostic}
            title="DIAGNÓSTICO"
            value={patient.diagnosis || "Não informado"}
          />
          <div className="col-span-2 sm:col-span-1">
            <PatientCardItem
              icon={clock}
              title="ÚLTIMA SESSÃO"
              value={latestSession ? formatDate(latestSession) : "—"}
            />
          </div>
        </section>
      )}
      {showActionButton && (
        <div className="mt-auto flex flex-col gap-1.75">
          <Button
            type="primary"
            className="w-full"
            onClick={(event) => {
              event.stopPropagation();
              onActionClick?.(event);
            }}
          >
            {actionButtonText}
          </Button>
          {typeof actionDescription === "string" && actionDescription.trim() !== "" && (
            <p className="text-left text-[11px] text-(--secondary)">
              {actionDescription}
            </p>
          )}
        </div>
      )}
    </Panel>
  );
}
