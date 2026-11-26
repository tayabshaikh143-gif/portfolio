function UpmsCover() {
  return (
    <div className="cover cover--upms">
      <div className="cover__top">
        <span>Project 01 / UPMS</span>
        <span>Concept diagram</span>
      </div>

      <div className="upms-map">
        <svg
          className="upms-map__lines"
          viewBox="0 0 560 330"
          fill="none"
          aria-hidden="true"
        >
          <path d="M280 165C236 136 228 104 178 83" />
          <path d="M280 165C333 134 352 100 405 82" />
          <path d="M280 165C238 191 230 233 175 246" />
          <path d="M280 165C333 195 344 236 400 252" />
          <circle cx="280" cy="165" r="74" />
          <circle cx="280" cy="165" r="122" strokeDasharray="3 8" />
        </svg>

        <div className="upms-map__core">
          <span>UPMS</span>
          <small>Transport, organised</small>
        </div>

        <span className="upms-map__label upms-map__label--routes">Routes</span>
        <span className="upms-map__label upms-map__label--vendors">
          Vendors
        </span>
        <span className="upms-map__label upms-map__label--tickets">
          Tickets
        </span>
        <span className="upms-map__label upms-map__label--boarding">
          Boarding
        </span>
      </div>

      <div className="cover__bottom">
        <span>Route-first architecture</span>
        <span>Academic project</span>
      </div>
    </div>
  );
}

function PortfolioCover() {
  return (
    <div className="cover cover--portfolio">
      <div className="cover__top">
        <span>Project 02 / Portfolio</span>
        <span>Built 2026</span>
      </div>

      <div className="portfolio-mark">
        <span className="portfolio-mark__ts">TS</span>
        <span className="portfolio-mark__dot" aria-hidden="true" />
      </div>

      <p className="portfolio-name">
        Tayab
        <br />
        Shaikh
      </p>

      <div className="cover__bottom">
        <span>React / CSS / Vite</span>
        <span>Design and build</span>
      </div>
    </div>
  );
}

function VideoCover() {
  return (
    <div className="cover cover--video">
      <div className="cover__top">
        <span>Project 03 / Video</span>
        <span>Creative practice</span>
      </div>

      <div className="video-editor" aria-hidden="true">
        <div className="video-editor__screen">
          <span className="video-editor__play" />
          <span className="video-editor__time">00:42</span>
          <span className="video-editor__wave">
            {[12, 22, 9, 31, 17, 36, 14, 26, 8, 30, 19, 34, 11, 24, 15, 28].map(
              (height, index) => (
                <i key={`${height}-${index}`} style={{ height }} />
              ),
            )}
          </span>
        </div>

        <div className="video-editor__timeline">
          <span className="video-editor__clip video-editor__clip--one" />
          <span className="video-editor__clip video-editor__clip--two" />
          <span className="video-editor__clip video-editor__clip--three" />
          <span className="video-editor__clip video-editor__clip--four" />
          <span className="video-editor__playhead" />
        </div>
      </div>

      <div className="cover__bottom">
        <span>Story / pacing / detail</span>
        <span>Digital video</span>
      </div>
    </div>
  );
}

const covers = {
  upms: UpmsCover,
  portfolio: PortfolioCover,
  video: VideoCover,
};

export default function ProjectCover({
  type,
  alt,
  image,
  imageWidth,
  imageHeight,
}) {
  if (image) {
    return (
      <div className="project-cover project-cover--photo">
        <img
          src={image}
          alt={alt}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  const Cover = covers[type];

  if (!Cover) {
    return null;
  }

  return (
    <div className="project-cover" role="img" aria-label={alt}>
      <Cover />
    </div>
  );
}
