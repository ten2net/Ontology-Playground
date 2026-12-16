import { useState } from 'react';
import { X, Github, ExternalLink, Download, Check } from 'lucide-react';
import { useDesignerStore } from '../../store/designerStore';
import { serializeToRDF } from '../../lib/rdf/serializer';
import { useT, useCommonT } from '../../i18n';

interface SubmitCatalogueModalProps {
  onClose: () => void;
}

const REPO_URL = 'https://github.com/microsoft/Ontology-Playground';

export function SubmitCatalogueModal({ onClose }: SubmitCatalogueModalProps) {
  const { t } = useT('designer');
  const { t: tc } = useCommonT();
  const ontology = useDesignerStore((s) => s.ontology);
  const rdfDocument = useDesignerStore((s) => s.rdfDocument);
  const [downloaded, setDownloaded] = useState(false);

  if (rdfDocument) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content submit-catalogue-modal" onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
          <h2 className="modal-title">
            <Github size={20} /> Submit to Catalogue
          </h2>
          <div role="alert" className="designer-import-error">
            Source-backed RDF cannot be submitted through the projection-only
            catalogue workflow. Export the complete RDF document instead.
          </div>
        </div>
      </div>
    );
  }

  const handleDownloadRdf = () => {
    const rdf = serializeToRDF(ontology, []);
    const slug = ontology.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ontology';
    const blob = new Blob([rdf], { type: 'application/rdf+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}.rdf`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  const handleDownloadMetadata = () => {
    const metadata = {
      name: ontology.name,
      description: ontology.description,
      icon: '📦',
      category: 'other',
      tags: [],
      author: '',
    };
    const blob = new Blob([JSON.stringify(metadata, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'metadata.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content submit-catalogue-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={18} /></button>
        <h2 className="modal-title">
          <Github size={20} /> Submit to Catalogue
        </h2>

        <div className="submit-step">
          <p className="submit-description">
            {t('designer.submitIntro1')}
            then open a pull request on the{' '}
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              t('designer.submitIntroLink') <ExternalLink size={12} />
            </a>.
          </p>

          <div className="submit-instructions">
            <h3>{t('designer.submitHow')}</h3>
            <ol>
              <li>{t('designer.submitStep1')}</li>
              <li>
                <a href={`${REPO_URL}/fork`} target="_blank" rel="noopener noreferrer">
                  t('designer.submitFork') <ExternalLink size={12} />
                </a>
              </li>
              <li>
                t('designer.submitStep3'){' '}
                <code>catalogue/community/your-username/</code>
              </li>
              <li>{t('designer.submitStep4')} <code>metadata.json</code> {t('designer.submitStep4Rest')}</li>
              <li>{t('designer.submitStep5')} <code>main</code>.</li>
            </ol>
          </div>

          <div className="submit-download-actions">
            <button className="designer-action-btn primary" onClick={handleDownloadRdf}>
              <Download size={14} /> t('designer.downloadRdf')
              {downloaded && <Check size={14} style={{ marginLeft: 4 }} />}
            </button>
            <button className="designer-action-btn secondary" onClick={handleDownloadMetadata}>
              <Download size={14} /> t('designer.downloadMetadata')
            </button>
          </div>

          <div className="submit-form-actions">
            <button className="designer-action-btn secondary" onClick={onClose}>{tc('common.close')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
