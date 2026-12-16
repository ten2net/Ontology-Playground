import { useT } from './I18nProvider';

interface TRichProps {
  namespace: string;
  id: string;
  /** Values for `{0}`, `{1}`, … placeholders. Strings are trusted, translator-authored
   * markup fragments (e.g. '<strong>term</strong>'), never user input. */
  values?: Array<string | number>;
  className?: string;
  style?: React.CSSProperties;
  tag?: 'p' | 'span' | 'div';
}

/** Render a translated message that contains trusted inline markup such as <strong>.
 * Only use with translator-authored strings; never pass user-supplied content. */
export function TRich({ namespace, id, values = [], className, style, tag = 'p' }: TRichProps) {
  const { t } = useT(namespace);
  const html = t(id, { args: values });
  const Tag = tag;
  return <Tag className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />;
}
