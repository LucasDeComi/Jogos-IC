import { useContext } from "react"
import Panel from "../components/ui/Panel"
import PanelTitle from "../components/ui/PanelTitle"
import PatientCard from "../components/ui/PatientCard"
import ProfilePicture from "../components/ui/ProfilePicture"
import Title from "../components/ui/Title"
import Input from "../components/ui/Input"
import Tip from "../components/ui/Tip"
import { PatientContext } from "../context/PatientContext"
import { profileColorValues } from "../utils/colors"

export default function Profile() {
  const { patients } = useContext(PatientContext)

  return (
    <section className="flex flex-col gap-6">
        <Panel className="flex flex-col sm:flex-row justify-between items-end min-[540px]:items-center gap-6 p-5 sm:p-7 rounded-2xl">
            <div className="flex items-center gap-6">
                <ProfilePicture name="Fábio Oliveira" className="min-w-21 min-h-21 text-3xl sm:min-w-29 sm:min-h-29 sm:text-4xl" />
                <div className="flex flex-col gap-1.75">
                    <Title className="text-2xl md:text-[28px] text-(--primary)!">Fábio Oliveira</Title>
                    <span className="text-xs md:text-sm text-(--text) font-medium">Terapeuta · Reabilitação com jogos</span>
                    <h2 className="text-xs md:text-sm text-(--secondary)">Cuidado centrado na pessoa, com espaço para o brincar e a colaboração.</h2>
                </div>
            </div>
            <article className="flex flex-col gap-0.5 p-4 bg-(--transparent) rounded-xl">
                <h3 className="text-2xl md:text-3xl text-(--primary) font-bold font-[Onest]">1</h3>
                <h4 className="text-xs text-(--primary) font-semibold">Paciente sob responsabilidade</h4>
                <span className="text-[11px] text-(--secondary)">Vínculos atuais no sistema</span>
            </article>
        </Panel>
        <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex flex-col gap-5 w-full sm:w-2/3 lg:w-1/3">
                <Panel className="flex flex-col gap-3 p-6">
                    <PanelTitle>Sobre mim</PanelTitle>
                    <p className="text-xs sm:text-sm text-(--text) leading-[1.75]">Acredito no potencial do brincar para tornar a reabilitação mais acolhedora e significativa. Busco adaptar as atividades às necessidades de cada pessoa, respeitando seu ritmo e seus objetivos.</p>
                </Panel>
            </div>
            <Panel className="flex flex-col gap-4 p-6">
                <div className="flex flex-col gap-1">
                    <PanelTitle>Pacientes sob responsabilidade</PanelTitle>
                    <h3 className="text-xs sm:text-[13px] text-(--secondary)">Pacientes Acompanhados por Fábio Oliveira</h3>
                </div>
                <Input
                    label="Pesquisar pacientes"
                    placeholder="Buscar por nome ou prontuário..."
                />
                <span className="text-xs text-(--secondary)">1 paciente encontrado</span>
                <div className="flex flex-col gap-4 max-h-100 overflow-y-scroll">
                    {patients[0] && (
                        <PatientCard
                            patient={patients[0]}
                            color={profileColorValues[0]}
                            showActionButton
                            actionButtonText="Solicitar transferência"
                            actionDescription="Solicitar este paciente para minha responsabilidade"
                        />
                    )}
                </div>
                <hr />
                <Tip icon={null}>A solicitação não altera o responsável pelo paciente imediatamente.</Tip>
            </Panel>
        </div>
    </section>
  )
}