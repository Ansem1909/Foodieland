import './RecipeBanner.scss'
import clsx from 'clsx'

export default (props) => {
  const {
    title,
    site,
    bgImgSrc,
  } = props

  return (
    <a
      className="recipe-banner"
      href="/"
      style={{ '--recipeBannerImg': `url(${bgImgSrc})` }}
    >
      <img
        className="ecipe-banner__title-image"
        src="/images/titleForBnner.svg"
        alt={title}
        width={172}
        height={60}
        loading="lazy"
      />
      <div className="recipe-banner__site">{site}</div>
    </a>
  )
};