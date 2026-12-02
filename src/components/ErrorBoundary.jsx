import React from 'react'
import PropTypes from 'prop-types'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('展台界面渲染异常', error, errorInfo)
  }

  handleRetry = () => {
    this.setState({ hasError: false })
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <main className="flex h-screen w-screen items-center justify-center bg-[#110f0d] p-6 text-bronze-100">
        <section className="w-full max-w-lg rounded-[28px] border border-bronze-700/40 bg-black/35 p-8 text-center shadow-2xl">
          <h1 className="text-2xl font-semibold">展台页面暂时无法显示</h1>
          <p className="mt-3 text-sm leading-6 text-bronze-300">
            可先尝试重新渲染当前视图，或刷新浏览器页面。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="min-h-[48px] rounded-full border border-celadon-500/40 bg-celadon-700/25 px-5 py-2 text-sm text-celadon-100"
            >
              重试视图
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="min-h-[48px] rounded-full border border-bronze-600/40 bg-bronze-800/25 px-5 py-2 text-sm text-bronze-100"
            >
              刷新页面
            </button>
          </div>
        </section>
      </main>
    )
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
}
