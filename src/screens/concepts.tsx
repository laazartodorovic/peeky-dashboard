"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { ConceptsModel } from "@/models/overview";
import { Favicon } from "./ui";
import { CheckDiscIcon, DotDiscIcon } from "@/screens/glyphs";
import { Section } from "./parts";
import { useMade } from "./made";
import { ChoiceMenu, ConceptRows, GROUPS, SORTS, type ConceptGroup, type ConceptSort } from "./concepts-list";


/*
  Concepts, in the overview's style. The heading is set like the overview's and says
  what concepts are: the brand's favicon and name, then "these are ready ad ideas, each with its
  script, in one format", the first highlight leading to the concepts, the second to Formats. Under
  it, like the Formats page's filters, two grey pills: Group (by static or video, effort or format)
  and Sort (suggested, easiest or hardest first, by name). Then the concepts still to make, each its
  own box (concepts-list.tsx), and under them the ones marked made on their own pages (made.ts).
*/

export function PeekyConcepts({ model }: { model: ConceptsModel }) {
  const made = useMade();
  const count = model.concepts.length;
  const toMake = model.concepts.filter((item) => !made.has(item.id));
  const done = model.concepts.filter((item) => made.has(item.id));
  const [group, setGroup] = useState<ConceptGroup>("none");
  const [sort, setSort] = useState<ConceptSort>("suggested");

  return (
    <div className="el-page el-concepts-page">
      <header className="el-todo-say el-fm-head" aria-label="What concepts are">
        <h1 className="el-say">
          <span className="el-say-brand">
            <Favicon icon={model.icon ?? {}} name={model.brandName} size={30} />
            {model.brandName},
          </span>{" "}
          these are{" "}
          <span className="whitespace-nowrap">
            <a href="#el-concepts-list" className="el-act is-lead" style={{ "--i": 0 } as CSSProperties}>
              <CheckDiscIcon className="el-act-icon is-lead" />
              ready ad ideas
            </a>
            ,
          </span>{" "}
          each with its script, in{" "}
          <span className="whitespace-nowrap">
            <Link href="/formats" className="el-act is-offer" style={{ "--i": 1 } as CSSProperties}>
              <DotDiscIcon className="el-act-icon is-offer" />
              one format
            </Link>
            .
          </span>
        </h1>
        {count ? (
          <div className="el-fm-filters" role="group" aria-label="Group and sort">
            <ChoiceMenu name="Group" value={group} options={GROUPS} onChange={setGroup} />
            <ChoiceMenu name="Sort" value={sort} options={SORTS} onChange={setSort} />
          </div>
        ) : null}
      </header>

      <Section id="el-concepts-list" title="Concepts to make" count={toMake.length} className={done.length ? "el-scripts" : "el-scripts el-cl-quiet-head"}>
        {count ? (
          toMake.length ? (
            <ConceptRows items={toMake} group={group} sort={sort} />
          ) : (
            <div className="el-empty-box">
              <p>Every concept is made. Write another one from a format.</p>
            </div>
          )
        ) : (
          <div className="el-empty-box">
            <p>
              No concepts for {model.brandName} yet. Open a format and choose New concept: it writes one, with its scenes and the ad’s copy.{" "}
              <Link href="/formats" className="el-btn el-btn-sm">
                Formats
              </Link>
            </p>
          </div>
        )}
      </Section>

      {done.length ? (
        <Section id="el-concepts-made" title="Made" count={done.length} className="el-scripts el-cl-made">
          <ConceptRows items={done} group={group} sort={sort} />
        </Section>
      ) : null}

    </div>
  );
}
