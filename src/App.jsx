import React, { useState, useEffect, useLayoutEffect, useCallback, useRef, useSyncExternalStore } from 'react'
import { BookOpen, ScrollText, Sparkles } from 'lucide-react'
import ceramicsData from './data/shouzhou_ceramics.json'
import CeramicDisplay from './components/CeramicDisplay'
import ArchiveReader from './components/ArchiveReader'
import DataPanel from './components/DataPanel'
import ArtifactRail from './components/ArtifactRail'
import { isCeramicFieldVisible } from './constants'

function resolveAssetUrl(assetPath) {
  if (!assetPath) {
    return assetPath
  }

  if (/^(https?:|data:|blob:|file:)/.test(assetPath)) {
    return assetPath
  }

  const baseUrl = import.meta.env.BASE_URL || '/'
  const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  const normalizedPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath
  return `${normalizedBaseUrl}${normalizedPath}`
}

const ceramics = ceramicsData.map((ceramic) => ({
  ...ceramic,
  imageUrl: resolveAssetUrl(ceramic.imageUrl),
  thumbnailUrl: resolveAssetUrl(ceramic.thumbnailUrl),
  processedImageUrl: resolveAssetUrl(ceramic.processedImageUrl),
}))

let wideMediaQuery = null

function getWideMediaQuery() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null
  }
  if (!wideMediaQuery) {
    // iframe 内的媒体查询使用该文档自己的视口。
    wideMediaQuery = window.matchMedia('(min-width: 1024px) and (aspect-ratio > 1/1)')
  }
  return wideMediaQuery
}

function subscribeToLayout(onChange) {
  const mediaQuery = getWideMediaQuery()
  if (!mediaQuery) {
    return () => {}
  }
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

function getWideLayout() {
  return getWideMediaQuery()?.matches ?? true
}

function getDefaultViewMode(ceramic) {
  return ceramic?.processedImageUrl ? 'asset' : 'archive'
}

function getPrimaryImage(ceramic) {
  return ceramic?.processedImageUrl || ceramic?.imageUrl
}

const preloadedSources = new Set()

function preloadImage(src) {
  if (!src || preloadedSources.has(src)) {
    return
  }
  preloadedSources.add(src)
  const img = new Image()
  img.src = src
}

function App() {
  const isWide = useSyncExternalStore(subscribeToLayout, getWideLayout, () => true)
  const [selectedId, setSelectedId] = useState(ceramics[0]?.id ?? null)
  const [viewMode, setViewMode] = useState(getDefaultViewMode(ceramics[0]))
  const [activeDialog, setActiveDialog] = useState(null)
  const galleryRef = useRef(null)
  const recordTriggerRef = useRef(null)
  const archiveTriggerRef = useRef(null)
  const previousDialogRef = useRef(null)

  const selectedCeramic = ceramics.find((ceramic) => ceramic.id === selectedId) ?? ceramics[0] ?? null

  useLayoutEffect(() => {
    if (galleryRef.current) {
      galleryRef.current.inert = Boolean(activeDialog)
    }
    const previousDialog = previousDialogRef.current
    previousDialogRef.current = activeDialog

    if (!activeDialog && previousDialog) {
      const trigger = previousDialog === 'archive' ? archiveTriggerRef : recordTriggerRef
      trigger.current?.focus()
    }
  }, [activeDialog])

  const selectedIdRef = useRef(selectedId)
  selectedIdRef.current = selectedId

  const handleSelectCeramic = useCallback((ceramic) => {
    if (!ceramic) {
      return
    }
    selectedIdRef.current = ceramic.id
    setSelectedId(ceramic.id)
    setViewMode(getDefaultViewMode(ceramic))
  }, [])

  const navigateCeramic = useCallback((direction) => {
    if (ceramics.length === 0) {
      return
    }
    const currentIndex = ceramics.findIndex((c) => c.id === selectedIdRef.current)
    const safeIndex = currentIndex >= 0 ? currentIndex : 0
    const nextIndex =
      direction === 'next'
        ? (safeIndex + 1) % ceramics.length
        : (safeIndex - 1 + ceramics.length) % ceramics.length

    handleSelectCeramic(ceramics[nextIndex])
  }, [handleSelectCeramic])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target
      const isEditing =
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || isEditing || activeDialog) {
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        navigateCeramic('prev')
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        navigateCeramic('next')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeDialog, navigateCeramic])

  useEffect(() => {
    if (ceramics.length === 0) {
      return
    }
    const currentIndex = ceramics.findIndex((c) => c.id === selectedId)
    if (currentIndex < 0) {
      return
    }
    const prevCeramic = ceramics[(currentIndex - 1 + ceramics.length) % ceramics.length]
    const nextCeramic = ceramics[(currentIndex + 1) % ceramics.length]
    preloadImage(getPrimaryImage(prevCeramic))
    preloadImage(getPrimaryImage(nextCeramic))
  }, [selectedId])

  const handleCloseDialog = useCallback(() => setActiveDialog(null), [])

  if (!selectedCeramic) {
    return (
      <main className="flex h-full w-full items-center justify-center bg-[#110f0d] p-6 text-bronze-200">
        暂无可展示的馆藏条目。
      </main>
    )
  }

  const activeViewMode = selectedCeramic.processedImageUrl ? viewMode : 'archive'
  const currentModeLabel = activeViewMode === 'asset' ? '器物视图' : '图录原页'
  const currentModeIcon = activeViewMode === 'asset' ? <Sparkles size={14} /> : <ScrollText size={14} />

  const navigation = (
    <ArtifactRail ceramics={ceramics} selectedId={selectedCeramic.id} onSelect={handleSelectCeramic} compact={!isWide} />
  )
  const recordButton = (
    <button
      ref={recordTriggerRef}
      type="button"
      onClick={() => setActiveDialog('record')}
      aria-haspopup="dialog"
      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-bronze-600/40 bg-bronze-800/20 px-5 py-2 text-sm text-bronze-100 transition active:scale-[0.97] active:opacity-80 hover:border-bronze-400/60 hover:bg-bronze-700/30"
    >
      <BookOpen size={18} />
      查看文物资料
    </button>
  )
  const exhibit = (
    <CeramicDisplay
      ceramic={selectedCeramic}
      viewMode={activeViewMode}
      onViewModeChange={setViewMode}
      onOpenArchive={() => setActiveDialog('archive')}
      archiveTriggerRef={archiveTriggerRef}
      compact={!isWide}
      navigation={navigation}
      recordButton={recordButton}
    />
  )

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#110f0d] text-bronze-100 select-none" style={{ touchAction: 'pan-x pan-y' }}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2b2219_0%,#110f0d_52%,#090807_100%)]" />
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-celadon-700/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-bronze-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(232,220,200,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,220,200,0.05) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      <div
        ref={galleryRef}
        data-gallery-layout={isWide ? 'wide' : 'compact'}
        className={isWide ? 'relative z-10 flex h-full flex-col overflow-hidden' : 'compact-gallery detail-scroll relative z-10'}
      >
        {isWide ? (
          <>
            <header className="shrink-0 px-4 pb-3 pt-3 sm:px-6 lg:px-8 lg:pb-4 lg:pt-4">
              <div className="rounded-[28px] border border-bronze-700/40 bg-black/25 px-5 py-3.5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.35em] text-bronze-500">Shouzhou Kiln Interactive Gallery</p>
                    <h1 className="mt-1.5 text-3xl font-semibold text-bronze-100 sm:text-4xl">寿州窑文物数字展台</h1>
                  </div>

                  <div className="flex flex-col gap-2.5 lg:items-end">
                    <div className="flex flex-wrap items-center gap-2">
                      {isCeramicFieldVisible(selectedCeramic, 'dynasty') && selectedCeramic.dynasty && (
                        <span className="rounded-full border border-celadon-700/40 bg-celadon-900/30 px-4 py-1.5 text-sm text-celadon-200">
                          {selectedCeramic.dynasty}
                        </span>
                      )}
                      {isCeramicFieldVisible(selectedCeramic, 'period') && selectedCeramic.period && (
                        <span className="rounded-full border border-bronze-700/40 bg-bronze-900/20 px-4 py-1.5 text-sm text-bronze-300">
                          {selectedCeramic.period}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2 rounded-full border border-bronze-600/30 bg-black/30 px-4 py-1.5 text-sm text-bronze-200">
                        {currentModeIcon}
                        {currentModeLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 self-start lg:self-auto">
                      <div className="rounded-full border border-bronze-700/40 bg-black/20 px-4 py-1.5 text-sm text-bronze-400">
                        馆藏总量 {ceramics.length} 件
                      </div>
                      {recordButton}
                    </div>
                  </div>
                </div>
              </div>
            </header>

            <main className="flex-1 min-h-0 px-4 pb-3 sm:px-6 lg:px-8 lg:pb-4">
              <div className="relative h-full min-h-0 overflow-hidden rounded-[32px] border border-bronze-700/30 bg-black/20 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-md">
                {exhibit}
              </div>
            </main>

            <div className="shrink-0">
              {navigation}
            </div>
          </>
        ) : (
          <div className="mx-auto max-w-3xl">
            <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-bronze-700/40 pb-3">
              <h1 className="text-base font-semibold text-bronze-100 sm:text-lg">寿州窑文物数字展台</h1>
              <span className="text-xs text-bronze-400">馆藏 {ceramics.length} 件</span>
            </header>
            <main className="pt-3">{exhibit}</main>
          </div>
        )}
      </div>

      {activeDialog === 'record' && (
        <DataPanel ceramic={selectedCeramic} onClose={handleCloseDialog} compact={!isWide} />
      )}
      {activeDialog === 'archive' && (
        <ArchiveReader ceramic={selectedCeramic} onClose={handleCloseDialog} compact={!isWide} />
      )}
    </div>
  )
}

export default App
