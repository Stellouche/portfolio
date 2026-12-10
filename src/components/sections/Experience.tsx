import { CalendarDays, ChartNoAxesCombined, Check, CodeXml, GraduationCap, Receipt, ShieldCheck, UsersRound, Wrench } from "lucide-react";
import { experience } from "@/data/experience";
import { ui, type Language } from "@/data/language";
import type { ExperienceEntry } from "@/types/portfolio";
import { SkillLabel } from "./SkillLabel";
import ExperienceMotion from "./ExperienceMotion";
import ExperienceDialog from "./ExperienceDialog";
import "./Experience.css";

const achievementIcons = {
  people: UsersRound, analytics: ChartNoAxesCombined, security: ShieldCheck, billing: Receipt,
  training: CalendarDays, mentoring: GraduationCap, code: CodeXml, tools: Wrench,
};

function ExperiencePeriod({ start, end, language }: Pick<ExperienceEntry, "start" | "end"> & { language: Language }) {
  const formatter = new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const format = (period: string) => formatter.format(new Date(period + "-01T00:00:00Z"));
  return <><time dateTime={start}>{format(start)}</time> — {end ? <time dateTime={end}>{format(end)}</time> : ui[language].present}</>;
}

function ExperienceRole({ entry, language }: { entry: ExperienceEntry; language: Language }) {
  const { id, company, start, end, engagement, location, workMode, tools, achievements } = entry;
  const copy = entry.copy[language];
  const labels = ui[language];
  const context = [engagement[language], [workMode?.[language], location[language]].filter(Boolean).join(", ")].join(" · ");

  return (
    <li className="experience-role" data-experience-reveal>
      <span className="experience-point" aria-hidden="true" />
      <div className="experience-role-copy">
        <p className="experience-date"><ExperiencePeriod start={start} end={end} language={language} /></p>
        <h4>{copy.shortTitle}</h4>
        <p className="experience-metadata">{context}</p>
        <p className="experience-summary">{copy.summary}</p>
        <ul className="experience-highlights">
          {copy.highlights.map((highlight) => <li key={highlight}><Check size={17} aria-hidden="true" />{highlight}</li>)}
        </ul>
        <ExperienceDialog id={id} title={copy.title} trigger={labels.details} triggerContext={copy.shortTitle} close={labels.closeExperience} eyebrow={labels.experienceModalEyebrow} headerDetails={
          <>
            <p className="experience-dialog-company"><strong>{company}</strong> · {engagement[language]}</p>
            <p className="experience-metadata"><ExperiencePeriod start={start} end={end} language={language} /> · {[workMode?.[language], location[language]].filter(Boolean).join(", ")}</p>
          </>
        }>
          <div className="experience-dialog-block"><p>{copy.introduction}</p></div>
          <section className="experience-dialog-block">
            <h3>{labels.responsibilities}</h3>
            <ul className="experience-responsibilities">
              {copy.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
            </ul>
          </section>
          <section className="experience-dialog-block">
            <h3>{labels.tools}</h3>
            <ul className="experience-tools">
              {tools.map((tool) => <li key={tool}><SkillLabel label={tool} language={language} group="backend" /></li>)}
            </ul>
          </section>
          <section className="experience-dialog-block experience-achievements">
            <h3>{labels.experienceAchievements}</h3>
            <p>{labels.experienceAchievementsIntro}</p>
            <ul>
              {achievements.map(({ id, icon, title, description, keywords }) => {
                const Icon = achievementIcons[icon];
                return (
                  <li key={id}>
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <h4>{title[language]}</h4>
                      <p>{description[language]}</p>
                      {keywords && <p className="experience-keywords">{keywords[language].join(" · ")}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </ExperienceDialog>
      </div>
    </li>
  );
}

export default function Experience({ language }: { language: Language }) {
  const labels = ui[language];
  const groups = new Map<string, ExperienceEntry[]>();
  for (const role of [...experience].sort((a, b) => a.start.localeCompare(b.start))) {
    const roles = groups.get(role.company) ?? [];
    roles.push(role);
    groups.set(role.company, roles);
  }
  const statistics = [
    { count: 5000, prefix: language === "fr" ? "≈ " : "~", value: language === "fr" ? "≈ 5 000" : "~5,000", label: labels.experienceUsers },
    { count: experience.length, value: experience.length, label: labels.experienceRoles },
    { count: 100, suffix: language === "fr" ? " %" : "%", value: language === "fr" ? "100 %" : "100%", label: labels.experienceRemote },
  ];

  return (
    <ExperienceMotion language={language}>
      <header className="experience-heading" data-experience-reveal>
        <p className="experience-eyebrow">{labels.experienceEyebrow}</p>
        <h2 id="experience-title">{labels.experienceHeading[0]} <em>{labels.experienceHeading[1]}</em></h2>
        <p>{labels.experienceIntro}</p>
      </header>
      {[...groups].map(([company, roles], index) => {
        const latestEnd = roles.every((role) => role.end) ? roles.map((role) => role.end).sort().at(-1) : undefined;
        const continues = index === groups.size - 1;
        return (
          <section className="experience-company" key={company} aria-labelledby={`experience-company-${roles[0].id}`}>
            <header className="experience-company-heading" data-experience-reveal>
              <h3 id={`experience-company-${roles[0].id}`}>{company}</h3>
              <p><ExperiencePeriod start={roles[0].start} end={latestEnd} language={language} /></p>
            </header>
            <div className={continues ? "experience-roadmap experience-roadmap--continues" : "experience-roadmap"}>
              <ol className="experience-roles" data-experience-reveal>
                {roles.map((entry) => <ExperienceRole key={entry.id} entry={entry} language={language} />)}
              </ol>
              {continues && (
                <div className="experience-continuation" data-experience-reveal>
                  <span className="experience-continuation-line" aria-hidden="true" />
                  <strong>{labels.experienceDuration}</strong>
                  <p>{labels.experienceContinuation}</p>
                </div>
              )}
            </div>
          </section>
        );
      })}
      <dl className="experience-stats">
        {statistics.map(({ count, prefix, suffix, value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="sr-only">{value}</span>
              <span className="whitespace-nowrap" data-experience-count={count} data-prefix={prefix} data-suffix={suffix} aria-hidden="true">{value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </ExperienceMotion>
  );
}
