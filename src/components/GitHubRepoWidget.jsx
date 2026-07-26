import React, { useState, useCallback } from 'react'
import '../styles/GitHubRepoWidget.css'

/* ── SVG Icon helpers ── */
const Icons = {
  folder: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="#fbe311">
      <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2c-.33-.44-.85-.7-1.4-.7Z" />
    </svg>
  ),
  file: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="#fbe31188">
      <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914Z" />
    </svg>
  ),
  readme: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="#fbe311">
      <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.744 3.744 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
    </svg>
  ),
  json: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="#f1e05a">
      <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914Z" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="#2496ed">
      <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914Z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
    </svg>
  ),
  fork: (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
    </svg>
  ),
  branch: (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
      <path d="M11.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm-2.25.75a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM3.5 3.25a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
      <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" /><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="#3fb950">
      <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 16 16" width="10" height="10" fill="currentColor">
      <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
    </svg>
  ),
  commit: (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <path d="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
      <path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.824.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z" />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
      <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
    </svg>
  ),
}

/* ── File-row component ── */
const FileRow = ({ file, isLast, onClick }) => (
  <div
    className={`grw-file-row ${isLast ? 'grw-file-row--last' : ''}`}
    onClick={(e) => { e.stopPropagation(); onClick(file) }}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onClick(file)}
  >
    <span className="grw-file-icon">
      {Icons[file.icon] || Icons.file}
    </span>
    <span className="grw-file-name">{file.name}</span>
    {file.type === 'dir' && <span className="grw-file-chevron">{Icons.chevron}</span>}
  </div>
)

/* ── Code viewer component ── */
const CodeViewer = ({ fileName, snippet }) => {
  const lines = snippet.code.split('\n')
  return (
    <div className="grw-code-viewer">
      <div className="grw-code-header">
        <span className="grw-code-filename">{Icons.file} {fileName}</span>
        <span className="grw-code-lines">{lines.length} lines</span>
      </div>
      <div className="grw-code-body">
        <div className="grw-line-numbers">
          {lines.map((_, i) => (
            <span key={i} className="grw-line-num">{i + 1}</span>
          ))}
        </div>
        <pre className="grw-code-content">
          <code>{snippet.code}</code>
        </pre>
      </div>
    </div>
  )
}

/* ── Language bar component ── */
const LanguageBar = ({ languages }) => (
  <div className="grw-lang-section">
    <div className="grw-lang-bar">
      {languages.map((lang) => (
        <div
          key={lang.name}
          className="grw-lang-segment"
          style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
          title={`${lang.name} ${lang.percent}%`}
        />
      ))}
    </div>
    <div className="grw-lang-labels">
      {languages.map((lang) => (
        <span key={lang.name} className="grw-lang-label">
          <span className="grw-lang-dot" style={{ backgroundColor: lang.color }} />
          <span className="grw-lang-name">{lang.name}</span>
          <span className="grw-lang-pct">{lang.percent}%</span>
        </span>
      ))}
    </div>
  </div>
)

/* ── Main Widget ── */
const GitHubRepoWidget = ({ project, compact = false }) => {
  const [activeTab, setActiveTab] = useState('files')
  const [selectedFile, setSelectedFile] = useState(null)
  const [starred, setStarred] = useState(false)
  const [starCount, setStarCount] = useState(project.stars || 0)
  const [copied, setCopied] = useState(false)

  const handleFileClick = useCallback((file) => {
    if (file.type === 'file' && project.codeSnippets?.[file.name]) {
      setSelectedFile(file.name)
      setActiveTab('code')
    }
  }, [project.codeSnippets])

  const handleBackToFiles = useCallback(() => {
    setSelectedFile(null)
    setActiveTab('files')
  }, [])

  const handleStar = useCallback((e) => {
    e.stopPropagation()
    e.preventDefault()
    setStarred((prev) => !prev)
    setStarCount((prev) => starred ? prev - 1 : prev + 1)
  }, [starred])

  const handleCopy = useCallback((e) => {
    e.stopPropagation()
    e.preventDefault()
    const url = project.github?.replace('.git', '') || ''
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }, [project.github])

  // Truncate description for the "About" section
  const shortDesc = project.description
    ? project.description.split('.').slice(0, 1).join('.') + '.'
    : ''

  return (
    <div className={`grw-widget ${compact ? 'grw-widget--compact' : ''}`} onClick={(e) => e.stopPropagation()}>
      {/* ── Header ── */}
      <div className="grw-header">
        <div className="grw-header-left">
          <svg viewBox="0 0 16 16" width="18" height="18" fill="#fbe311" className="grw-gh-icon">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
          <span className="grw-repo-path">
            <span className="grw-repo-owner">Vanshdeep001</span>
            <span className="grw-repo-sep">/</span>
            <span className="grw-repo-name">{project.repoName || project.title}</span>
          </span>
        </div>
        <div className="grw-header-right">
          <button
            className={`grw-star-btn ${starred ? 'grw-star-btn--active' : ''}`}
            onClick={handleStar}
            title={starred ? 'Unstar' : 'Star'}
          >
            {Icons.star}
            <span>{starCount}</span>
          </button>
        </div>
      </div>

      {/* ── About section: description + tag + stats ── */}
      <div className="grw-about">
        <p className="grw-about-desc">{shortDesc}</p>
        <div className="grw-about-meta">
          <span className="grw-topic-badge">{project.tag}</span>
          <span className="grw-meta-stat">{Icons.star} {starCount}</span>
          <span className="grw-meta-stat">{Icons.fork} {project.forks || 0}</span>
          <span className="grw-meta-stat">{Icons.commit} {project.commits || '—'}</span>
        </div>
      </div>

      {/* ── Tab bar ── */}
      <div className="grw-tabs">
        <button
          className={`grw-tab ${activeTab === 'files' ? 'grw-tab--active' : ''}`}
          onClick={(e) => { e.stopPropagation(); handleBackToFiles() }}
        >
          {Icons.file} Code
        </button>
        <button
          className={`grw-tab ${activeTab === 'stats' ? 'grw-tab--active' : ''}`}
          onClick={(e) => { e.stopPropagation(); setActiveTab('stats'); setSelectedFile(null) }}
        >
          {Icons.eye} Insights
        </button>
        <div className="grw-tab-spacer" />
        <button className="grw-clone-btn" onClick={handleCopy} title="Copy repo URL">
          {copied ? Icons.check : Icons.copy}
          <span>{copied ? 'Copied!' : 'Clone'}</span>
        </button>
      </div>

      {/* ── Tab content ── */}
      <div className="grw-content">
        {activeTab === 'files' && (
          <div className="grw-files-list">
            {/* Latest commit row */}
            <div className="grw-commit-row">
              {Icons.commit}
              <span className="grw-commit-msg">Latest commit</span>
              <span className="grw-commit-time">{project.lastCommit || 'recently'}</span>
            </div>
            {project.files?.map((file, i) => (
              <FileRow
                key={file.name}
                file={file}
                isLast={i === project.files.length - 1}
                onClick={handleFileClick}
              />
            ))}
          </div>
        )}

        {activeTab === 'code' && selectedFile && project.codeSnippets?.[selectedFile] && (
          <div className="grw-code-tab">
            <button className="grw-back-btn" onClick={(e) => { e.stopPropagation(); handleBackToFiles() }}>
              ← Back to files
            </button>
            <CodeViewer
              fileName={selectedFile}
              snippet={project.codeSnippets[selectedFile]}
            />
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grw-stats-tab">
            <div className="grw-stats-grid">
              <div className="grw-stat-item">
                <span className="grw-stat-icon">{Icons.commit}</span>
                <span className="grw-stat-value">{project.commits || '—'}</span>
                <span className="grw-stat-label">Commits</span>
              </div>
              <div className="grw-stat-item">
                <span className="grw-stat-icon">{Icons.branch}</span>
                <span className="grw-stat-value">{project.defaultBranch || 'main'}</span>
                <span className="grw-stat-label">Branch</span>
              </div>
              <div className="grw-stat-item">
                <span className="grw-stat-icon">{Icons.fork}</span>
                <span className="grw-stat-value">{project.forks || 0}</span>
                <span className="grw-stat-label">Forks</span>
              </div>
              <div className="grw-stat-item">
                <span className="grw-stat-icon">{Icons.star}</span>
                <span className="grw-stat-value">{starCount}</span>
                <span className="grw-stat-label">Stars</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Language bar ── */}
      {project.languages && <LanguageBar languages={project.languages} />}

      {/* ── Footer: Live Site + GitHub ── */}
      <div className="grw-footer">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="grw-live-link"
          >
            <span className="grw-live-dot" />
            Live Site
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="grw-view-link"
        >
          {Icons.link} GitHub
        </a>
        <span className="grw-branch-tag">
          {Icons.branch} {project.defaultBranch || 'main'}
        </span>
      </div>
    </div>
  )
}

export default GitHubRepoWidget
