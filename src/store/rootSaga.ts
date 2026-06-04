import { all } from 'redux-saga/effects';
import productCategorySaga from './modules/product/category/category.saga';

export default function* rootSaga() {
  yield all([productCategorySaga()]);
}
