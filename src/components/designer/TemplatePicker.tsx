import { designerTemplates } from '../../data/designerTemplates';
import { useDesignerStore } from '../../store/designerStore';
import { useT } from '../../i18n';

interface TemplatePickerProps {
  onTemplateSelected?: () => void;
}

export function TemplatePicker({
  onTemplateSelected,
}: TemplatePickerProps = {}) {
  const loadDraft = useDesignerStore((s) => s.loadDraft);
  const { t } = useT('designer');

  return (
    <div className="template-picker">
      <div className="template-picker-header">
        <h3>{t('designer.templateTitle')}</h3>
        <p>{t('designer.templateBody')}</p>
      </div>
      <div className="template-picker-grid">
        {designerTemplates.map((t) => (
          <button
            key={t.id}
            className="template-card"
            onClick={() => {
              loadDraft(t.ontology);
              onTemplateSelected?.();
            }}
          >
            <span className="template-card-icon">{t.icon}</span>
            <span className="template-card-label">{t.label}</span>
            <span className="template-card-desc">{t.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
