"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Language } from "@/data/language";
import { frenchSkills, skillGroups, type SkillGroupId } from "@/data/skills";
import { SkillLabel, skillGroupIcons } from "./SkillLabel";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export default function ToolkitSearch({ language }: { language: Language }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SkillGroupId | "all">("all");
  const input = useRef<HTMLInputElement>(null);
  const fr = language === "fr";
  const searchLabel = fr ? "Rechercher une technologie" : "Search for a technology";
  const clearLabel = fr ? "Effacer la recherche" : "Clear search";
  const search = normalize(query.trim());
  const groups = skillGroups.filter(({ id }) => filter === "all" || filter === id)
    .map((group) => ({
      ...group,
      entries: [...group.featured, ...group.additional].filter((label) =>
        [label, frenchSkills[label] ?? label].some((text) => normalize(text).includes(search))),
    }))
    .filter(({ entries }) => entries.length > 0);
  const count = groups.reduce((total, { entries }) => total + entries.length, 0);
  const empty = fr ? "Aucun résultat pour cette recherche." : "No matching skills.";

  return (
    <>
      <div className="toolkit-search" role="search" aria-label={searchLabel}>
        <Search size={20} aria-hidden="true" />
        <input ref={input} type="search" aria-label={searchLabel} placeholder={searchLabel + "…"} value={query} onChange={(event) => setQuery(event.target.value)} />
        {query && (
          <button type="button" aria-label={clearLabel} title={clearLabel} onClick={() => { setQuery(""); input.current?.focus(); }}>
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="toolkit-filters" role="group" aria-label={fr ? "Filtrer par catégorie" : "Filter by category"}>
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{fr ? "Tout" : "All"}</button>
        {skillGroups.map(({ id, filter: label }) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label[language]}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{count ? (fr ? `Résultats : ${count}` : `Results: ${count}`) : empty}</p>
      <div className="toolkit-results">
        {groups.map(({ id, title, entries }) => {
          const Icon = skillGroupIcons[id];
          return (
            <section className="toolkit-group" key={id} aria-labelledby={`toolkit-${id}`}>
              <h2 id={`toolkit-${id}`}><Icon size={20} aria-hidden="true" />{title[language]}</h2>
              <ul>
                {entries.map((label) => <li key={label}><SkillLabel label={label} language={language} group={id} /></li>)}
              </ul>
            </section>
          );
        })}
        {!count && <p className="toolkit-empty">{empty}</p>}
      </div>
    </>
  );
}
