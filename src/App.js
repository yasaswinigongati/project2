import {useState, useEffect} from 'react'
import Header from './components/Header'
import DishItem from './components/DishItem'
import './App.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [restaurantName, setRestaurantName] = useState('')
  const [menuList, setMenuList] = useState([])
  const [activeCategoryId, setActiveCategoryId] = useState('')
  const [cartItems, setCartItems] = useState({})

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        const response = await fetch(dishesApiUrl)
        if (response.ok) {
          const data = await response.json()
          const restaurantData = data[0]
          setRestaurantName(restaurantData.restaurant_name)

          const formattedMenuList = restaurantData.table_menu_list.map(
            eachMenu => ({
              menuCategory: eachMenu.menu_category,
              menuCategoryId: eachMenu.menu_category_id,
              categoryDishes: eachMenu.category_dishes.map(eachDish => ({
                dishId: eachDish.dish_id,
                dishName: eachDish.dish_name,
                dishPrice: eachDish.dish_price,
                dishImage: eachDish.dish_image,
                dishCurrency: eachDish.dish_currency,
                dishCalories: eachDish.dish_calories,
                dishDescription: eachDish.dish_description,
                dishAvailability: eachDish.dish_Availability,
                dishType: eachDish.dish_Type,
                addonCat: eachDish.addonCat,
              })),
            }),
          )

          setMenuList(formattedMenuList)
          if (formattedMenuList.length > 0) {
            setActiveCategoryId(formattedMenuList[0].menuCategoryId)
          }
        }
      } catch (error) {
        console.error('Error fetching menu:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRestaurantData()
  }, [])

  const onIncrementQuantity = dishId => {
    setCartItems(prevCart => ({
      ...prevCart,
      [dishId]: (prevCart[dishId] || 0) + 1,
    }))
  }

  const onDecrementQuantity = dishId => {
    setCartItems(prevCart => {
      const currentQty = prevCart[dishId] || 0
      if (currentQty <= 0) {
        return prevCart
      }
      return {
        ...prevCart,
        [dishId]: currentQty - 1,
      }
    })
  }

  const totalCartCount = Object.values(cartItems).reduce(
    (acc, count) => acc + count,
    0,
  )

  const activeCategory = menuList.find(
    each => each.menuCategoryId === activeCategoryId,
  )

  return (
    <div className="app-container">
      <Header restaurantName={restaurantName} cartCount={totalCartCount} />

      {isLoading ? (
        <div className="loader-container">
          <p>Loading...</p>
        </div>
      ) : (
        <>
          <nav className="tabs-container">
            <ul className="tabs-list">
              {menuList.map(eachCategory => {
                const isActive =
                  eachCategory.menuCategoryId === activeCategoryId
                return (
                  <li key={eachCategory.menuCategoryId} className="tab-item">
                    <button
                      type="button"
                      className={`tab-button ${isActive ? 'active-tab' : ''}`}
                      onClick={() =>
                        setActiveCategoryId(eachCategory.menuCategoryId)
                      }
                    >
                      {eachCategory.menuCategory}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <main className="dishes-container">
            <ul className="dishes-list">
              {activeCategory?.categoryDishes.map(dish => (
                <DishItem
                  key={dish.dishId}
                  dishDetails={dish}
                  quantity={cartItems[dish.dishId] || 0}
                  onIncrement={onIncrementQuantity}
                  onDecrement={onDecrementQuantity}
                />
              ))}
            </ul>
          </main>
        </>
      )}
    </div>
  )
}

export default App