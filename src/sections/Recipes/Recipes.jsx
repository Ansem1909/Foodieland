import './Recipes.scss'
import clsx from 'clsx'
import Section from '@/layouts/Section'
import Grid from '@/components/Grid'
import CategoryCard from '@/components/CategoryCard/index.js'
import RecipeBanner from '@/components/RecipeBanner/index.js'
import RecipeCard from '@/components/RecipeCard/index.js'

export default () => {
  const recipes = [
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'banner',
      bannerComponent: <RecipeBanner/>,
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },
    {
      type: 'recipe',
      title: 'Big and Juicy Wagyu Beef Cheeseburger',
      tags: [
        {
          iconName: 'timer',
          label: '30 Minutes',
        },
        {
          iconName: 'fork-knife',
          label: 'Chicken',
        },
      ],
      imgSrc: '/src/assets/images/recipes/burger.jpg',
    },



  ]

  return (
    <Section
      title="Simple and tasty recipes"
      titleId="recipes"
      description="Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim"
    >
      <Grid columns={3}>
        {recipes.map((recipe, index) => {
          const {type, ...rest} = recipe

          if (type === 'banner') {
            return recipe.bannerComponent
          }

          return <RecipeCard {...rest} key={recipe.title} />
        })}
      </Grid>
    </Section>
  )
}