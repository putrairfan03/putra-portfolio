interface LiveAppPreviewProps {
  title: string;
  url: string;
  displayUrl: string;
  previewImage: string;
  onExpand: () => void;
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="preview-expand-icon" aria-hidden="true">
      <path
        d="M9.75 2.75H13.25V6.25M6.25 13.25H2.75V9.75M13.25 2.75L9 7M2.75 13.25L7 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LiveAppPreview({
  title,
  url,
  displayUrl,
  previewImage,
  onExpand,
}: LiveAppPreviewProps) {
  return (
    <div className="app-preview-window">
      {/* Frosted minimal browser chrome */}
      <div className="app-preview-chrome">
        <div className="app-preview-dots" aria-hidden="true">
          <span className="app-preview-dot" />
          <span className="app-preview-dot" />
          <span className="app-preview-dot" />
        </div>

        <div className="app-preview-url" title={url}>
          <span className="app-preview-live-dot" aria-hidden="true" />
          <span className="app-preview-url-text">{displayUrl}</span>
        </div>

        <button
          type="button"
          className="app-preview-expand-btn"
          aria-label={`Open interactive live preview of ${title}`}
          onClick={onExpand}
        >
          <ExpandIcon />
        </button>
      </div>

      {/* Crisp preview image stage (click launches full interactive live app modal) */}
      <div
        className="app-preview-viewport"
        role="button"
        tabIndex={0}
        aria-label={`Launch interactive preview window for ${title}`}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExpand();
          }
        }}
      >
        <img
          src={previewImage}
          alt={`${title} interface preview`}
          loading="lazy"
          draggable={false}
          className="app-preview-img"
        />

        <div className="app-preview-overlay" aria-hidden="true">
          <span className="app-preview-overlay__pill">
            <ExpandIcon />
            <span>Launch Interactive Preview</span>
          </span>
        </div>
      </div>
    </div>
  );
}
