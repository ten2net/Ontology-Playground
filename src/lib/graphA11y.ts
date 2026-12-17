import type { Language } from '../i18n';
import { translate } from '../i18n/core';
import type { Ontology } from '../data/ontology';
import type { GraphView } from './graphView';

/** Accessible name for the graph canvas in the given UI language (default English).
 * English wording is kept byte-for-byte identical for existing test expectations. */
export function describeOntologyGraph(
  ontology: Ontology,
  view?: Pick<GraphView, 'mode' | 'visibleNodeCount' | 'visibleEdgeCount'>,
  language: Language = 'en',
): string {
  const tr = (key: string, options?: Record<string, string | number>) =>
    translate(language, 'a11y', key, options);
  const pluralize = (count: number, singularKey: string, pluralKey: string): string =>
    tr(count === 1 ? singularKey : pluralKey, { count });

  const name = ontology.name?.trim();
  const subject = name
    ? tr('a11y.graphNamed', { name })
    : tr('a11y.graph');
  const entityTypes = pluralize(ontology.entityTypes.length, 'a11y.entityType', 'a11y.entityTypes');
  const relationships = pluralize(ontology.relationships.length, 'a11y.relationship', 'a11y.relationships');
  const overview = view?.mode === 'bounded'
    ? tr('a11y.overview', {
        entities: pluralize(view.visibleNodeCount, 'a11y.entityType', 'a11y.entityTypes'),
        relationships: pluralize(view.visibleEdgeCount, 'a11y.relationship', 'a11y.relationships'),
      })
    : '';
  return `${subject}: ${entityTypes}, ${relationships}.${overview}${tr('a11y.interactive')}`;
}
