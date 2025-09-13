import { configureStore } from "@reduxjs/toolkit"

import homeReducer from "./slices/home/homeSlice"

import countriesReducer from "./slices/countries/countriesSlice"
import packagesReducer from "./slices/packages/packagesSlice"

import couponsReducer from "./slices/coupons/couponsSlice"
import couponReducer from "./slices/coupons/couponSlice"

import competitionsReducer from "./slices/competitions/competitionsSlice"

import bannersReducer from "./slices/banners/bannersSlice"

import newsReducer from "./slices/news/newsSlice"

import ProviderReducer from "./slices/provider/providerSlice"

import categoriesReducer from "./slices/categories/categoriesSlice"

import clientReducer from "./slices/client/clientSlice"

import subscriptionsReducer from "./slices/subscriptions/subscriptionsSlice"

import socialReducer from "./slices/social/socialSlice"

const store = configureStore({
  reducer: {
    home: homeReducer,
    countries: countriesReducer,
    coupons: couponsReducer,
    coupon: couponReducer,
    packages: packagesReducer,
    categories: categoriesReducer,
    competitions: competitionsReducer,
    banners: bannersReducer,
    news: newsReducer,
    serviceProvider: ProviderReducer,
    client: clientReducer,
    subscriptions: subscriptionsReducer,
    social: socialReducer,
  },
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export default store
