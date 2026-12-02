import React from 'react'
import PropTypes from 'prop-types'
import {
  BookOpen,
  Building2,
  Layers,
  MapPin,
  Ruler,
  Sparkles,
  X,
} from 'lucide-react'
import { isCeramicFieldVisible } from '../constants'
import GalleryDialog from './GalleryDialog'

function DetailSection({ icon: Icon, title, children, accent = 'bronze' }) {
  const accentClasses =
    accent === 'celadon'
      ? 'border-celadon-600/30 bg-celadon-950/25 shadow-[0_16px_40px_rgba(25,61,45,0.2)]'
      : 'border-bronze-700/35 bg-black/35 shadow-[0_16px_40px_rgba(0,0,0,0.24)]'

  return (
    <section className={`rounded-[24px] border px-4 py-3.5 backdrop-blur-md ${accentClasses}`}>
      <div className="mb-2.5 flex items-center gap-2 text-sm font-medium text-bronze-100">
        <Icon className="h-4 w-4 text-celadon-300" />
        {title}
      </div>
      {children}
    </section>
  )
}

DetailSection.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  accent: PropTypes.oneOf(['bronze', 'celadon']),
}

function hasDisplayValue(value) {
  if (value == null) return false
  if (typeof value !== 'string') return true
  return value.trim() !== ''
}

function ValuePair({ label, value }) {
  if (!hasDisplayValue(value)) {
    return null
  }

  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/5 py-1.5 first:pt-0 last:border-b-0 last:pb-0">
      <span className="shrink-0 text-sm text-bronze-500">{label}</span>
      <span className="record-value min-w-0 text-right text-sm text-bronze-100">
        {value}
      </span>
    </div>
  )
}

ValuePair.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}

function getDimensionEntries(ceramic) {
  const dims = ceramic.dimensions
  if (!dims || typeof dims !== 'object') {
    return []
  }

  const unit = dims.unit || '厘米'
  const isPillow = ceramic.name.includes('枕')
  const isWeight = ceramic.name.includes('镇')

  const fieldLabels = [
    ['mouthDiameter', '口径'],
    ['bellyCircumference', '腹围'],
    ['diameter', '直径'],
    ['baseDiameter', isWeight ? '底座径' : '底径'],
    ['length', isPillow ? '枕面长' : '长度'],
    ['width', isPillow ? '枕面宽' : '宽度'],
    ['thickness', '厚度'],
    ['baseLength', '底座长'],
    ['baseWidth', '底座宽'],
    ['height', '高度'],
  ]

  return fieldLabels.flatMap(([field, label]) => {
    const raw = dims[field]
    return typeof raw === 'number' && raw > 0 ? [{ label, value: `${raw} ${unit}` }] : []
  })
}

export default function DataPanel({ ceramic, onClose, compact }) {
  const showDescription = isCeramicFieldVisible(ceramic, 'description') && hasDisplayValue(ceramic.description)
  const showTags = isCeramicFieldVisible(ceramic, 'highlightTags') && ceramic.highlightTags?.length > 0
  const dimensionEntries = isCeramicFieldVisible(ceramic, 'dimensions') ? getDimensionEntries(ceramic) : []
  const showDimensions = dimensionEntries.length > 0
  const showExcavation =
    isCeramicFieldVisible(ceramic, 'excavation') &&
    Object.values(ceramic.excavation || {}).some(hasDisplayValue)
  const showCollection =
    isCeramicFieldVisible(ceramic, 'collection') &&
    Object.values(ceramic.collection || {}).some(hasDisplayValue)
  const showTechnicalFeatures =
    isCeramicFieldVisible(ceramic, 'technicalFeatures') && ceramic.technicalFeatures?.length > 0
  const showHistoricalSignificance =
    isCeramicFieldVisible(ceramic, 'historicalSignificance') && hasDisplayValue(ceramic.historicalSignificance)

  const summary = (
    <div className="mt-3 flex flex-wrap items-end justify-between gap-3 rounded-[20px] border border-bronze-700/30 bg-white/5 px-4 py-3">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.24em] text-bronze-500">
          {ceramic.archiveId || ceramic.id}
        </p>
        <h4 className="mt-1 text-lg font-medium text-bronze-100">{ceramic.name}</h4>
        {ceramic.nameEn && <p lang="en" className="mt-1 text-sm text-bronze-400">{ceramic.nameEn}</p>}
      </div>
      {showTags && (
        <div className="flex flex-wrap gap-2">
          {ceramic.highlightTags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-celadon-600/30 bg-celadon-500/10 px-3 py-1 text-xs text-celadon-100"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <GalleryDialog
      className={`overlay-fade fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md ${
        compact ? 'compact-record compact-record-padding' : 'p-3 sm:p-5'
      }`}
      onClose={onClose}
      labelledBy="data-panel-title"
    >
      <div
        className={`sheet-pop flex w-full flex-col overflow-hidden border border-bronze-700/40 bg-[linear-gradient(180deg,rgba(14,12,11,0.98)_0%,rgba(19,16,14,0.97)_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl ${
          compact ? 'h-full max-w-3xl rounded-[20px]' : 'max-h-[92dvh] max-w-5xl rounded-[28px]'
        }`}
      >
        <div className={`shrink-0 border-b border-bronze-700/25 ${compact ? 'px-4 py-2.5' : 'px-5 py-3.5 sm:px-7'}`}>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 id="data-panel-title" className="text-xl font-semibold text-bronze-50">文物档案摘要</h3>
            </div>
            <button
              data-dialog-close
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full border border-bronze-600/30 bg-bronze-900/20 p-2 text-bronze-300 transition active:scale-95 hover:border-bronze-400/50 hover:bg-bronze-700/30 hover:text-bronze-100"
              aria-label="关闭资料弹窗"
            >
              <X size={20} />
            </button>
          </div>

          {!compact && summary}
        </div>

        <div
          className={`detail-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain ${compact ? 'px-4 pb-4' : 'px-5 py-4 sm:px-7 sm:py-5'}`}
          tabIndex={0}
          role="region"
          aria-label="文物档案正文"
        >
          {compact && summary}
          <div className={`grid grid-cols-1 items-start gap-3.5 ${compact ? 'mt-3' : 'lg:grid-cols-2'}`}>
            {(showDescription || showTags) && (
              <DetailSection icon={Sparkles} title="展签说明" accent="celadon">
                {showDescription && <p className="text-sm leading-6 text-bronze-200">{ceramic.description}</p>}
                {showTags && (
                  <div className={`${showDescription ? 'mt-2.5 ' : ''}flex flex-wrap gap-2`}>
                    {ceramic.highlightTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-celadon-600/30 bg-celadon-500/10 px-3 py-1 text-xs text-celadon-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </DetailSection>
            )}

            {showHistoricalSignificance && (
              <DetailSection icon={BookOpen} title="史学价值" accent="celadon">
                <p className="text-sm leading-6 text-bronze-200">{ceramic.historicalSignificance}</p>
              </DetailSection>
            )}

            {showDimensions && (
              <DetailSection icon={Ruler} title="尺寸数据">
                {dimensionEntries.map((item) => (
                  <ValuePair key={item.label} label={item.label} value={item.value} />
                ))}
              </DetailSection>
            )}

            {showTechnicalFeatures && (
              <DetailSection icon={Layers} title="工艺特征">
                <ul className="space-y-2">
                  {ceramic.technicalFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-5 text-bronze-200">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-celadon-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {showExcavation && (
              <DetailSection icon={MapPin} title="出土与流传">
                <ValuePair label="地点" value={ceramic.excavation?.location} />
                <ValuePair label="方式" value={ceramic.excavation?.method} />
                <ValuePair label="捐赠人" value={ceramic.excavation?.donor} />
                <ValuePair label="时间" value={ceramic.excavation?.date} />
              </DetailSection>
            )}

            {showCollection && (
              <DetailSection icon={Building2} title="馆藏信息">
                <ValuePair label="馆藏单位" value={ceramic.collection?.institution} />
                <ValuePair label="状态" value={ceramic.collection?.status} />
              </DetailSection>
            )}
          </div>
        </div>
      </div>
    </GalleryDialog>
  )
}

DataPanel.propTypes = {
  ceramic: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    nameEn: PropTypes.string,
    archiveId: PropTypes.string,
    description: PropTypes.string.isRequired,
    highlightTags: PropTypes.arrayOf(PropTypes.string),
    dimensions: PropTypes.shape({
      mouthDiameter: PropTypes.number,
      bellyCircumference: PropTypes.number,
      diameter: PropTypes.number,
      baseDiameter: PropTypes.number,
      length: PropTypes.number,
      width: PropTypes.number,
      thickness: PropTypes.number,
      baseLength: PropTypes.number,
      baseWidth: PropTypes.number,
      height: PropTypes.number,
      unit: PropTypes.string,
    }),
    excavation: PropTypes.shape({
      location: PropTypes.string,
      method: PropTypes.string,
      donor: PropTypes.string,
      date: PropTypes.string,
    }),
    collection: PropTypes.shape({
      institution: PropTypes.string,
      status: PropTypes.string,
    }),
    technicalFeatures: PropTypes.arrayOf(PropTypes.string),
    historicalSignificance: PropTypes.string,
    hiddenFields: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  compact: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
}
