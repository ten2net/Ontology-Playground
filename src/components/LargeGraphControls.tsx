import { useState, type FormEvent } from 'react';
import type { GraphView } from '../lib/graphView';
import { SemanticDepthSlider } from './SemanticDepthSlider';
import { useT } from '../i18n';

interface LargeGraphControlsProps {
  graphView: GraphView;
  totalNodeCount: number;
  totalEdgeCount: number;
  searchInput: string;
  appliedSearch: string;
  depth: number;
  maxDepth: number;
  canReset: boolean;
  selectedEntity: {
    name: string;
    hiddenNeighborCount: number;
    isExpanded: boolean;
    canExpand: boolean;
  } | null;
  onSearchInputChange: (value: string) => void;
  onSearch: () => void;
  onDepthChange: (depth: number) => void;
  onExpandSelectedEntity: () => void;
  onCollapseSelectedEntity: () => void;
  onShowOverview: () => void;
}

export function LargeGraphControls({
  graphView,
  totalNodeCount,
  totalEdgeCount,
  searchInput,
  appliedSearch,
  depth,
  maxDepth,
  canReset,
  selectedEntity,
  onSearchInputChange,
  onSearch,
  onDepthChange,
  onExpandSelectedEntity,
  onCollapseSelectedEntity,
  onShowOverview,
}: LargeGraphControlsProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useT('graph');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <section
      className={`large-graph-panel${collapsed ? ' large-graph-panel--collapsed' : ''}`}
      aria-label={t('largeGraph.ariaLabel')}
    >
      <div className="large-graph-header">
        <div>
          <div className="large-graph-title">{t('largeGraph.title')}</div>
          <div className="large-graph-tier">{t('largeGraph.tier')}</div>
        </div>
        <button
          type="button"
          className="large-graph-collapse"
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? t('largeGraph.open') : t('largeGraph.hide')}
        </button>
      </div>

      {!collapsed && (
        <>
          <p className="large-graph-counts" aria-live="polite">
            {t('largeGraph.counts', { visibleNodes: graphView.visibleNodeCount.toLocaleString(), totalNodes: totalNodeCount.toLocaleString(), visibleEdges: graphView.visibleEdgeCount.toLocaleString(), totalEdges: totalEdgeCount.toLocaleString() })}
          </p>

          <form className="large-graph-search" onSubmit={handleSubmit}>
            <label htmlFor="large-graph-search">{t('largeGraph.jumpLabel')}</label>
            <div>
              <input
                id="large-graph-search"
                type="search"
                value={searchInput}
                onChange={(event) => onSearchInputChange(event.target.value)}
                placeholder={t('largeGraph.searchPlaceholder')}
              />
              <button type="submit">{t('largeGraph.find')}</button>
            </div>
          </form>

          <div className="large-graph-options">
            <div className="large-graph-detail-header">
              <label htmlFor="large-graph-depth">
                Detail: <strong>{t('largeGraph.detail', { depth, unit: depth === 1 ? t('largeGraph.hop') : t('largeGraph.hops') })}</strong>
                <span className="large-graph-depth-max">
                  {' '}{t('largeGraph.max', { max: maxDepth })}
                </span>
              </label>
              <button
                type="button"
                disabled={!canReset}
                onClick={onShowOverview}
              >
                {t('largeGraph.resetView')}
              </button>
            </div>
            <SemanticDepthSlider
              id="large-graph-depth"
              max={maxDepth}
              value={depth}
              disabled={maxDepth <= 1}
              onDepthChange={onDepthChange}
              aria-label={t('largeGraph.detail', { depth, unit: depth === 1 ? t('largeGraph.hop') : t('largeGraph.hops') })}
              aria-valuetext={`${depth} ${depth === 1 ? t('largeGraph.hop') : t('largeGraph.hops')}`}
            />
          </div>

          <div className="large-graph-selection-action">
            {selectedEntity?.isExpanded ? (
              <button
                type="button"
                aria-label={t('largeGraph.hideNeighborsLabel', { name: selectedEntity.name })}
                onClick={onCollapseSelectedEntity}
              >
                {t('largeGraph.hideNeighbors')}
              </button>
            ) : selectedEntity
              && selectedEntity.hiddenNeighborCount > 0
              ? (
                <button
                  type="button"
                  disabled={!selectedEntity.canExpand}
                  aria-label={t('largeGraph.showNeighborsLabel', { count: selectedEntity.hiddenNeighborCount, noun: selectedEntity.hiddenNeighborCount === 1 ? t('largeGraph.neighbor') : t('largeGraph.neighbors'), name: selectedEntity.name })}
                  onClick={onExpandSelectedEntity}
                >
                  {t('largeGraph.showNeighbors', { count: selectedEntity.hiddenNeighborCount, vars: { count: selectedEntity.hiddenNeighborCount.toLocaleString() }, noun: selectedEntity.hiddenNeighborCount === 1 ? t('largeGraph.neighbor') : t('largeGraph.neighbors') })}
                </button>
              ) : (
                <button type="button" disabled>
                  {!selectedEntity
                    ? t('largeGraph.selectN')
                    : t('largeGraph.noHidden')}
                </button>
              )}
          </div>
          <div className="large-graph-status" aria-live="polite">
            {selectedEntity
              && selectedEntity.hiddenNeighborCount > 0
              && !selectedEntity.canExpand ? (
                <p className="large-graph-warning" role="status">
                  {t('largeGraph.warning', { count: selectedEntity.hiddenNeighborCount, vars: { count: selectedEntity.hiddenNeighborCount.toLocaleString() }, noun: selectedEntity.hiddenNeighborCount === 1 ? t('largeGraph.remains') : t('largeGraph.remain'), limit: graphView.visibleNodeCount.toLocaleString() })}
                </p>
              ) : appliedSearch && graphView.searchMatchCount > 0 ? (
                <p className="large-graph-result">
                  {t('largeGraph.matching', { count: graphView.searchMatchCount, vars: { count: graphView.searchMatchCount.toLocaleString() }, noun: graphView.searchMatchCount === 1 ? t('largeGraph.entity') : t('largeGraph.entities') })}
                </p>
              ) : appliedSearch ? (
                <p className="large-graph-warning" role="alert">
                  {t('largeGraph.noMatch')}
                </p>
              ) : null}
          </div>
          <p className="large-graph-hint">
            {t('largeGraph.hint')}
          </p>
        </>
      )}
    </section>
  );
}
