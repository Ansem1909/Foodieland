import './Banner.scss'
import { Image } from 'minista'
import Button from '@/components/Button'

export default () => {
  return (
    <div className="banner">
      <div className="banner__inner container">
        <div className="banner__body">
          <h2 className="banner__title">
            Everyone can be<br />a chef in their own kitchen
          </h2>
          <div className="banner__description">
            <p>
              Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad
              minim
            </p>
          </div>
          <Button className="banner__button" href="/">Learn more</Button>
        </div>
        <Image
          className="banner__image"
          src="/src/assets/images/bnnerImg.png"
        ></Image>
      </div>
    </div>
  )
};