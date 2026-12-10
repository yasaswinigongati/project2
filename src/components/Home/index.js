import {Component} from 'react'
import Header from '../Header'
import DishItem from '../DishItem'
import './index.css'

const DISHES_API_URL =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

class Home extends Component {
  state = {
    restaurantName: 'UNI Resto Cafe',
    menuList: [],
    activeCategoryId: '',
    isLoading: true,
  }

  componentDidMount() {
    this.getRestaurantMenu()
  }

  getFormattedDishes = dishes =>
    dishes.map(eachDish => ({
      dishId: eachDish.dish_id,
      dishName: eachDish.dish_name,
      dishPrice: eachDish.dish_price,
      dishCurrency: eachDish.dish_currency,
      dishDescription: eachDish.dish_description,
      dishImage: eachDish.dish_image,
      dishCalories: eachDish.dish_calories,
      dishAvailability: eachDish.dish_Availability,
      addonCat: eachDish.addonCat,
    }))

  getRestaurantMenu = async () => {
    const response = await fetch(DISHES_API_URL)
    if (response.ok) {
      const data = await response.json()
      const restaurantData = Array.isArray(data) ? data[0] : data
      const formattedMenu = (restaurantData.table_menu_list || []).map(
        eachCategory => ({
          menuCategory: eachCategory.menu_category,
          menuCategoryId: eachCategory.menu_category_id,
          categoryDishes: this.getFormattedDishes(
            eachCategory.category_dishes || [],
          ),
        }),
      )

      this.setState({
        restaurantName: restaurantData.restaurant_name || 'UNI Resto Cafe',
        menuList: formattedMenu,
        activeCategoryId:
          formattedMenu.length > 0 ? formattedMenu[0].menuCategoryId : '',
        isLoading: false,
      })
    } else {
      this.setState({isLoading: false})
    }
  }

  onSelectCategory = menuCategoryId => {
    this.setState({activeCategoryId: menuCategoryId})
  }

  renderCategoryTabs = () => {
    const {menuList, activeCategoryId} = this.state

    return (
      <ul className="category-tabs-list">
        {menuList.map(eachCategory => {
          const isActive = eachCategory.menuCategoryId === activeCategoryId
          return (
            <li key={eachCategory.menuCategoryId} className="category-tab-item">
              <button
                type="button"
                className={`category-tab-button ${
                  isActive ? 'active-tab-button' : ''
                }`}
                onClick={() =>
                  this.onSelectCategory(eachCategory.menuCategoryId)
                }
              >
                {eachCategory.menuCategory}
              </button>
            </li>
          )
        })}
      </ul>
    )
  }

  renderDishesList = () => {
    const {menuList, activeCategoryId} = this.state
    const activeCategory = menuList.find(
      eachCategory => eachCategory.menuCategoryId === activeCategoryId,
    )
    const dishes = activeCategory ? activeCategory.categoryDishes : []

    return (
      <ul className="dishes-list">
        {dishes.map(eachDish => (
          <DishItem key={eachDish.dishId} dishDetails={eachDish} />
        ))}
      </ul>
    )
  }

  render() {
    const {restaurantName, isLoading} = this.state

    return (
      <div className="home-page-container">
        <Header restaurantName={restaurantName} />
        {isLoading ? (
          <p className="loading-text">Loading menu...</p>
        ) : (
          <div className="menu-content-container">
            {this.renderCategoryTabs()}
            {this.renderDishesList()}
          </div>
        )}
      </div>
    )
  }
}

export default Home
