import { motion } from 'framer-motion';
import { X, MousePointer, Target, MessageSquare, Link2, Lightbulb, Command } from 'lucide-react';
import { useT, useCommonT, TRich } from '../i18n';

interface HelpModalProps {
  onClose: () => void;
}

export function HelpModal({ onClose }: HelpModalProps) {
  const { t } = useT('help');
  const { t: tGlobal } = useCommonT();
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 700 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>{t('help.title')}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={tGlobal('common.close')}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <MousePointer size={20} color="var(--ms-blue)" />
              <span className="feature-title" style={{ marginBottom: 0 }}>{t('help.explore.title')}</span>
            </div>
            <TRich namespace="help" id="help.explore.body" className="feature-text" />
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <Target size={20} color="var(--ms-purple)" />
              <span className="feature-title" style={{ marginBottom: 0 }}>{t('help.quests.title')}</span>
            </div>
            <TRich namespace="help" id="help.quests.body" className="feature-text" />
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <MessageSquare size={20} color="var(--ms-yellow-fg)" />
              <span className="feature-title" style={{ marginBottom: 0 }}>{t('help.query.title')}</span>
            </div>
            <TRich namespace="help" id="help.query.body" className="feature-text" />
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <Link2 size={20} color="var(--ms-green)" />
              <span className="feature-title" style={{ marginBottom: 0 }}>{t('help.bindings.title')}</span>
            </div>
            <TRich namespace="help" id="help.bindings.body" className="feature-text" />
          </div>

          <div style={{
            padding: 16,
            background: 'rgba(0, 120, 212, 0.1)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12
          }}>
            <Lightbulb size={20} color="var(--ms-blue)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: 'var(--ms-blue)' }}>{t('help.about.title')}</strong>
              <TRich id="help.about.body" namespace="help" tag="p"
                style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }} />
            </div>
          </div>

          <div className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <Command size={20} color="var(--ms-blue)" />
              <span className="feature-title" style={{ marginBottom: 0 }}>{t('help.shortcuts.title')}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>
              <kbd className="help-kbd">⌘K</kbd><span>{t('help.shortcuts.palette')}</span>
              <kbd className="help-kbd">?</kbd><span>{t('help.shortcuts.help')}</span>
              <kbd className="help-kbd">Esc</kbd><span>{t('help.shortcuts.close')}</span>
              <kbd className="help-kbd">↑ ↓</kbd><span>{t('help.shortcuts.navigate')}</span>
              <kbd className="help-kbd">↵</kbd><span>{t('help.shortcuts.select')}</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <button className="btn btn-primary" onClick={onClose}>
            {t('help.gotIt')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
