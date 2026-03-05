import './CategoryCard.scss'
import clsx from 'clsx'
import { Image } from 'minista'

export default (props) => {
  const {
    title,
    imageSrc,
    gradient,
  } = props

  return (
    <article
      className="category-card"
      style={{ backgroundImage: gradient }}
    >
      <Image
        className="category-card__image"
        src={imageSrc}
      />
      <h3 className="category-card__title h6">
        {title}
      </h3>
    </article>
  )
};