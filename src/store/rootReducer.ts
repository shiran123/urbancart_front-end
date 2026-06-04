import { combineReducers } from '@reduxjs/toolkit';
import productCategorySlice from './modules/product/category/category.slice';

const rootReducer = combineReducers({
  productCategorySlice: productCategorySlice,
});

export default rootReducer;
