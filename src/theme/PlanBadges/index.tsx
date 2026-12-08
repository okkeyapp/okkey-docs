import React, {type ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const PLANS = ['free', 'enterprise'] as const;

type PlanId = (typeof PLANS)[number];

const COPY = {
  ru: {
    label: 'Тариф',
    missing:
      'TODO: у страницы нет корректного frontmatter plans. Бейдж обязателен на каждой странице.',
    invalid: 'TODO: frontmatter plans содержит неизвестное значение.',
    labels: {
      free: 'Бесплатный',
      enterprise: 'Предприятие',
    },
    hints: {
      free: 'Тариф «Бесплатный». Его получает установка, которую вы делаете сами.',
      enterprise: 'Тариф «Предприятие». Его настраивает сотрудник Okkey.',
    },
  },
  en: {
    label: 'Plan',
    missing:
      'TODO: this page has no valid plans frontmatter. The badge is required on every page.',
    invalid: 'TODO: plans frontmatter contains an unknown value.',
    labels: {
      free: 'Free',
      enterprise: 'Enterprise',
    },
    hints: {
      free: 'Free. You get this plan when you install Okkey yourself.',
      enterprise: 'Enterprise. An Okkey employee sets this plan up.',
    },
  },
  // Tier names match packages/i18n/src/locales/web/{de,fr,nl}.json (plan.free / plan.enterprise).
  de: {
    label: 'Tarif',
    missing:
      'TODO: Diese Seite hat kein gültiges plans-Frontmatter. Das Badge ist auf jeder Seite erforderlich.',
    invalid: 'TODO: Das plans-Frontmatter enthält einen unbekannten Wert.',
    labels: {
      free: 'Free',
      enterprise: 'Enterprise',
    },
    hints: {
      free: 'Free. Diesen Tarif erhalten Sie, wenn Sie Okkey selbst installieren.',
      enterprise: 'Enterprise. Ein Okkey-Mitarbeiter richtet diesen Tarif ein.',
    },
  },
  fr: {
    label: 'Forfait',
    missing:
      'TODO: cette page n\'a pas de frontmatter plans valide. Le badge est requis sur chaque page.',
    invalid: 'TODO: le frontmatter plans contient une valeur inconnue.',
    labels: {
      free: 'Gratuit',
      enterprise: 'Enterprise',
    },
    hints: {
      free: 'Gratuit. Vous obtenez ce forfait lorsque vous installez Okkey vous-même.',
      enterprise: 'Enterprise. Un employé Okkey configure ce forfait.',
    },
  },
  nl: {
    label: 'Plan',
    missing:
      'TODO: deze pagina heeft geen geldige plans-frontmatter. De badge is vereist op elke pagina.',
    invalid: 'TODO: de plans-frontmatter bevat een onbekende waarde.',
    labels: {
      free: 'Gratis',
      enterprise: 'Enterprise',
    },
    hints: {
      free: 'Gratis. U krijgt dit plan wanneer u Okkey zelf installeert.',
      enterprise: 'Enterprise. Een Okkey-medewerker richt dit plan in.',
    },
  },
} as const;

function parsePlans(value: unknown): {ok: true; plans: PlanId[]} | {ok: false} {
  if (!Array.isArray(value)) {
    return {ok: false};
  }
  const plans: PlanId[] = [];
  for (const item of value) {
    if (typeof item !== 'string' || !PLANS.includes(item as PlanId)) {
      return {ok: false};
    }
    plans.push(item as PlanId);
  }
  return {ok: true, plans};
}

export default function PlanBadges(): ReactNode {
  const {frontMatter} = useDoc();
  const {i18n} = useDocusaurusContext();
  const copy =
    COPY[i18n.currentLocale as keyof typeof COPY] ?? COPY.en;
  const parsed = parsePlans(frontMatter.plans);

  if (!parsed.ok) {
    const message =
      frontMatter.plans === undefined ? copy.missing : copy.invalid;
    return <div className="plan-badges plan-badges--missing">{message}</div>;
  }

  const active = new Set(parsed.plans);
  return (
    <div className="plan-badges" data-plan-badge="true">
      <div className="plan-badges__row">
        <span className="plan-badges__channel">{copy.label}</span>
        {PLANS.map((plan) => (
          <span
            key={plan}
            className={active.has(plan) ? 'plan-chip plan-chip--on' : 'plan-chip'}
            title={copy.hints[plan]}
          >
            {copy.labels[plan]}
          </span>
        ))}
      </div>
    </div>
  );
}
