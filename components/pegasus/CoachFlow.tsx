"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronLeft, Dumbbell,
  Globe, LockKeyhole, RotateCcw, TrendingUp, Users,
} from "lucide-react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { coachingTour } from "./coachingTour";
import { roleCopy, coachExamplePath } from "./roleTour";
import { copy } from "./copy";
import base from "./pegasus.module.css";
import s from "./coachFlow.module.css";

const icons = [Globe, Users, Dumbbell, TrendingUp];
const reps = [6, 7, 8];

function Example({ step, next }: { step: number; next: () => void }) {
  const { locale } = useLocale();
  const t = coachingTour[locale];
  const heading = [t.site[0], t.request[0], t.program[0], t.report[0]][step];
  return (
    <div className={s.example}>
      <div className={s.chrome}>
        <span aria-hidden="true"><i /><i /><i /></span>
        {step === 0 ? <><LockKeyhole size={12} />wingsapp.fit/coach/alex-marin</> : <strong>Wings</strong>}
      </div>
      {step === 0 ? (
        <div className={s.website}>
          <div className={s.signature}>AM</div>
          <div>
            <small>{t.site[0]}</small>
            <strong>Alex Marin</strong>
            <p>{t.site[1]}</p>
          </div>
          <button type="button" onClick={next}>{t.site[2]} <ArrowUpRight size={16} /></button>
        </div>
      ) : (
        <div className={s.client}>
          <div className={s.identity}>
            <span>MD</span>
            <div><strong>Mara D.</strong><p>{heading}</p></div>
          </div>
          {step === 1 && <>
            <blockquote>{t.request[1]}</blockquote>
            <div className={s.schedule}><CalendarDays size={18}/>{t.request[2]}</div>
          </>}
          {step === 2 && (
            <ul>
              {["3 × 6–8", "3 × 10", "3 × 8"].map((sets, i) => (
                <li key={sets}><Dumbbell size={17} />{t.program[i + 1]}<strong>{sets}</strong></li>
              ))}
            </ul>
          )}
          {step === 3 && <>
            <p className={s.metric}>{t.report[1]}</p>
            <div className={s.chart}>
              {reps.map((count, i) => (
                <div key={count}>
                  <span style={{ height: count * 7 }}>{count}</span>
                  <small>{new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" })
                    .format(Date.UTC(2026, 10, 2 + i * 2))}</small>
                </div>
              ))}
            </div>
            <p className={s.note}>{t.report[2]}</p>
          </>}
        </div>
      )}
    </div>
  );
}

export default function CoachFlow() {
  const { locale } = useLocale();
  const t = coachingTour[locale];
  const [step, setStep] = useState(0);
  const [, title, accent, body, nextLabel] = t.steps[step];
  const last = step === t.steps.length - 1;
  const advance = () => setStep(last ? 0 : step + 1);
  return (
    <section id="coach-flow" className={s.flow} aria-label={t.link}>
      <div className={base.wrap}>
        <div className={s.steps} role="group" aria-label={t.link}>
          {t.steps.map(([name], index) => {
            const Icon = icons[index];
            return (
              <button type="button" key={name} onClick={() => setStep(index)}
                aria-pressed={step === index} aria-controls="coach-story">
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                <span>{name}</span>
                {step > index && <Check size={15} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <div id="coach-story" className={s.stage}>
          <div className={s.text} aria-live="polite" aria-atomic="true">
            <p className={base.kicker}>{t.example} · 0{step+1} / 04</p>
            <h2>{title} <span>{accent}</span></h2>
            <p className={base.description}>{body}</p>
            {step === 0 && <a className={base.exampleLink} href={coachExamplePath(locale)}>
              {roleCopy[locale].exampleLink} <ArrowUpRight size={17} />
            </a>}
          </div>
          <div className={s.illustration}>
            <Example step={step} next={advance} />
          </div>
          <div className={s.actions}>
            <button type="button" className={base.round} disabled={!step}
              onClick={() => setStep(step - 1)} aria-label={copy[locale].controls[3]}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" className={base.primary} onClick={advance}>
              {nextLabel}{last ? <RotateCcw size={17}/> : <ArrowRight size={17}/>}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
