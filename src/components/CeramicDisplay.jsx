import React from 'react'
import PropTypes from 'prop-types'
import { Eye, Sparkles, ZoomIn } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import { isCeramicFieldVisible } from '../constants'

function ModeToggle({ viewMode, onChange }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-bronze-700/40 bg-black/35 p-1 backdrop-blur-md">
      <button
        type="button"
        onClick={() => onChange('asset')}
        aria-pressed={viewMode === 'asset'}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm transition active:scale-[0.96] ${
          viewMode === 'asset'
            ? 'bg-linear-to-r/srgb from-celadon-600 to-celadon-400 text-[#07100c] shadow-[0_0_24px_rgba(90,173,129,0.45)]'
            : 'text-bronze-300 hover:text-bronze-100'
        }`}
      >
        <Sparkles size={16} />
        器物视图
      </button>
      <button
        type="button"
        onClick={() => onChange('archive')}
        aria-pressed={viewMode === 'archive'}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm transition active:scale-[0.96] ${
          viewMode === 'archive'
            ? 'bg-bronze-500 text-[#1a120c] shadow-[0_0_24px_rgba(168,133,86,0.35)]'
            : 'text-bronze-300 hover:text-bronze-100'
        }`}
      >
        <Eye size={16} />
        图录原页
      </button>
    </div>
  )
}

function AssetStage({ ceramic }) {
  const assetSrc = ceramic.processedImageUrl || ceramic.imageUrl

  return (
    <div
      key="asset-stage"
      className="relative h-full w-full overflow-hidden rounded-[28px] border border-celadon-500/20 bg-[radial-gradient(circle_at_top,rgba(41,61,50,0.95)_0%,rgba(16,20,18,0.98)_58%,rgba(9,10,10,1)_100%)]"
    >
      <div className="glow-breathe absolute h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(90,173,129,0.38)_0%,rgba(90,173,129,0.06)_42%,transparent_70%)] blur-3xl" />
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="hero-float relative h-full w-full">
          <ImageWithFallback
            src={assetSrc}
            fallbackSrc={ceramic.imageUrl}
            alt={`${ceramic.name}器物视图`}
            className="h-full w-full object-contain drop-shadow-[0_32px_60px_rgba(0,0,0,0.6)]"
            style={{ filter: 'contrast(1.06) brightness(1.02) saturate(1.04)' }}
          />
        </div>
      </div>
    </div>
  )
}

AssetStage.propTypes = {
  ceramic: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    processedImageUrl: PropTypes.string,
  }).isRequired,
}

function ArchiveStage({ ceramic, onOpenFullscreen, triggerRef, compact }) {
  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpenFullscreen()
    }
  }

  return (
    <div
      ref={triggerRef}
      onClick={onOpenFullscreen}
      aria-haspopup="dialog"
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`全屏查阅${ceramic.name}图录原页`}
      className="relative h-full w-full cursor-pointer overflow-hidden rounded-[28px] border border-bronze-500/35 bg-[linear-gradient(160deg,#f2ead9_0%,#e4d7bf_52%,#d7c6a9_100%)] shadow-[inset_0_2px_20px_rgba(61,45,26,0.16),0_18px_60px_rgba(0,0,0,0.25)] transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300"
    >
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22 viewBox=%220 0 120 120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.9%22/%3E%3C/svg%3E")',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <ImageWithFallback
          src={ceramic.imageUrl}
          alt={`${ceramic.name}图录原页`}
          className="h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(61,45,26,0.2)]"
          style={{
            filter: 'contrast(1.02) brightness(0.98)',
            mixBlendMode: 'multiply',
          }}
        />
      </div>

      <div
        className={
          compact
            ? 'pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-black/65 to-transparent p-3'
            : 'absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity hover:bg-black/30'
        }
      >
        <div className={`flex items-center gap-2 rounded-full border border-bronze-300/40 bg-bronze-900/60 px-5 py-2.5 backdrop-blur-md ${compact ? '' : 'zoom-hint-pulse'}`}>
          <ZoomIn size={20} className="text-bronze-200" />
          <span className="text-sm font-medium tracking-wide text-bronze-100">
            {compact ? '全屏查阅原页' : '点击全屏查阅原页'}
          </span>
        </div>
      </div>
    </div>
  )
}

ArchiveStage.propTypes = {
  ceramic: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
  }).isRequired,
  onOpenFullscreen: PropTypes.func.isRequired,
  triggerRef: PropTypes.object.isRequired,
  compact: PropTypes.bool.isRequired,
}

export default function CeramicDisplay({
  ceramic, viewMode, onViewModeChange, onOpenArchive, archiveTriggerRef, compact, navigation, recordButton,
}) {
  const hasProcessedAsset = Boolean(ceramic.processedImageUrl)
  const activeMode = hasProcessedAsset ? viewMode : 'archive'
  const stage = (
    <div key={`stage-${activeMode}-${ceramic.id}`} className="relative z-10 h-full w-full">
      {activeMode === 'asset' ? (
        <AssetStage ceramic={ceramic} />
      ) : (
        <ArchiveStage
          ceramic={ceramic}
          onOpenFullscreen={onOpenArchive}
          triggerRef={archiveTriggerRef}
          compact={compact}
        />
      )}
    </div>
  )
  const viewControls = hasProcessedAsset ? (
    <ModeToggle viewMode={activeMode} onChange={onViewModeChange} />
  ) : (
    <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bronze-600/35 bg-black/30 px-4 py-2 text-sm text-bronze-200">
      <Eye size={16} className="text-bronze-300" />
      图录原页
    </div>
  )
  const title = (
    <h2
      className={
        compact
          ? 'text-[1.4rem] font-semibold leading-snug text-bronze-50 wrap-anywhere sm:text-3xl'
          : 'text-2xl font-semibold text-bronze-50 sm:text-3xl lg:text-[2rem] lg:leading-snug xl:text-4xl xl:leading-tight'
      }
    >
      {ceramic.name}
    </h2>
  )
  const englishName = ceramic.nameEn && (
    <p
      lang="en"
      className={
        compact
          ? 'mt-1.5 text-sm leading-relaxed text-bronze-400 wrap-anywhere'
          : 'mt-2 text-xs uppercase leading-relaxed tracking-[0.2em] text-bronze-400 sm:text-sm'
      }
    >
      {ceramic.nameEn}
    </p>
  )
  const description = isCeramicFieldVisible(ceramic, 'description') && ceramic.description && (
    <p
      className={
        compact
          ? 'whitespace-pre-wrap text-base leading-7 text-bronze-200 wrap-anywhere'
          : 'mt-3 whitespace-pre-wrap text-sm leading-relaxed text-bronze-300 sm:text-base sm:leading-6'
      }
    >
      {ceramic.description}
    </p>
  )
  const tags = isCeramicFieldVisible(ceramic, 'highlightTags') && ceramic.highlightTags?.length > 0 && (
    <div className="flex flex-wrap gap-2 pb-0.5">
      {ceramic.highlightTags.slice(0, 4).map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-bronze-700/40 bg-bronze-900/20 px-3 py-1 text-xs text-bronze-200"
        >
          {tag}
        </span>
      ))}
    </div>
  )

  if (compact) {
    return (
      <>
        <div className="h-[clamp(10rem,38dvh,25rem)]">{stage}</div>
        <div className="space-y-3 px-1 pb-4 pt-3">
          <div>
            {title}
            {englishName}
          </div>
          {viewControls}
        </div>
        {navigation}
        <section className="mt-4 space-y-3 rounded-[20px] border border-bronze-700/30 bg-black/25 p-4" aria-label="展签与文物资料">
          {(description || tags) && <h3 className="text-lg font-semibold text-bronze-100">展签说明</h3>}
          {description}
          {tags}
          {recordButton}
        </section>
      </>
    )
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden p-4 sm:p-5 lg:p-6 xl:p-7">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(232,220,200,0.7) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-4 lg:flex-row lg:gap-7 xl:gap-10">
        <div className="relative min-h-0 min-w-0 flex-1">{stage}</div>
        <div className="detail-scroll flex min-h-0 w-full flex-1 flex-col gap-3.5 overflow-y-auto pr-1 lg:w-[33%] lg:flex-none">
          <div className="flex shrink-0 justify-end">{viewControls}</div>
          <div className="flex flex-col justify-start">
            {title}
            {englishName}
            {description}
          </div>
          {tags}
        </div>
      </div>
    </div>
  )
}

ModeToggle.propTypes = {
  viewMode: PropTypes.oneOf(['asset', 'archive']).isRequired,
  onChange: PropTypes.func.isRequired,
}

CeramicDisplay.propTypes = {
  ceramic: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    nameEn: PropTypes.string,
    description: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    processedImageUrl: PropTypes.string,
    archiveId: PropTypes.string,
    highlightTags: PropTypes.arrayOf(PropTypes.string),
    hiddenFields: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  viewMode: PropTypes.oneOf(['asset', 'archive']).isRequired,
  onViewModeChange: PropTypes.func.isRequired,
  onOpenArchive: PropTypes.func.isRequired,
  archiveTriggerRef: PropTypes.object.isRequired,
  compact: PropTypes.bool.isRequired,
  navigation: PropTypes.node.isRequired,
  recordButton: PropTypes.node.isRequired,
}
