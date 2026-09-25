import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

// The azl.au 2x2 tile mark, with the garden's sprout in place of the "A"
const GardenMark = () => (
  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="22" height="22" rx="4" fill="#1E5AA8" />
    <rect x="26" y="2" width="22" height="22" rx="4" fill="#3B82C4" />
    <rect x="2" y="26" width="22" height="22" rx="4" fill="#5BA3D9" />
    <rect x="26" y="26" width="22" height="22" rx="4" fill="#1E5AA8" />
    <g fill="white" transform="translate(25 25) scale(0.118) translate(-256 -290)">
      <rect x="240" y="240" width="32" height="200" rx="16" />
      <path d="M 256 250 Q 175 245 130 130 Q 235 175 256 250 Z" />
      <path d="M 256 250 Q 337 245 382 130 Q 277 175 256 250 Z" />
    </g>
  </svg>
)

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  // Like the "Azul Labs" wordmark: last word in brand blue
  const split = title.lastIndexOf(" ")
  const lead = split > 0 ? title.slice(0, split + 1) : ""
  const accent = split > 0 ? title.slice(split + 1) : title
  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={baseDir} class="page-title-link" aria-label={`${title} home`}>
        <span class="page-title-mark" aria-hidden="true">
          <GardenMark />
        </span>
        <span class="page-title-text">
          {lead}
          <span class="page-title-accent">{accent}</span>
        </span>
      </a>
    </h2>
  )
}

PageTitle.css = `
.page-title {
  font-size: 1.35rem;
  margin: 0;
  font-family: var(--titleFont);
  font-weight: 500;
  letter-spacing: -0.02em;
}

.page-title-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--dark);
  background: none !important;
  padding: 0 !important;
}

.page-title-mark {
  display: inline-flex;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
}

.page-title-mark svg {
  width: 100%;
  height: 100%;
  display: block;
}

.page-title-text {
  line-height: 1.15;
}

.page-title-accent {
  color: var(--secondary);
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
