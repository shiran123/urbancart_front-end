import { call, put, takeLatest } from 'redux-saga/effects';

import {
  CREATE_PRODUCT_CATEGORY,
  CREATE_PRODUCT_CATEGORY_FAIL,
  CREATE_PRODUCT_CATEGORY_SUCCESS,
  DELETE_PRODUCT_CATEGORY,
  LIST_PRODUCT_CATEGORIES,
  LIST_PRODUCT_CATEGORIES_FAIL,
  LIST_PRODUCT_CATEGORIES_SUCCESS,
  UPDATE_PRODUCT_CATEGORY,
} from './category.constant';
import {
  createProductCategoryApi,
  deleteProductCategoryApi,
  listProductCategoryApi,
  updateProductCategoryApi,
} from './category.api';
import { ProductCategoryProps } from '../../../../modules/product/types/product-types';
import { ApiError, ApiSuccess } from '../../../../types/api-types';
import type {
  DeleteProductCategoryDTO,
  ListProductCategoryDTO,
  ProductCategoryDTO,
  UpdateProductCategoryDTO,
} from '../../../../modules/product/types/product-types';
import {
  createProductCategoryFail,
  createProductCategorySuccess,
  deleteProductCategoryFail,
  deleteProductCategorySuccess,
  listProductCategoriesFail,
  listProductCategoriesSuccess,
  updateProductCategoryFail,
  updateProductCategorySuccess,
} from './category.action';

function* createProductCategory({ payload }: any): Generator {
  try {
    const args: ProductCategoryProps = {
      categoryCode: payload.categoryCode,
      categoryName: payload.categoryName,
      categoryDescription: payload.categoryDescription,
    };
    const productCategory = yield call(createProductCategoryApi, args);
    const successArgs: ApiSuccess<any> = {
      success: true,
      message: 'Product category created successfully',
      data: productCategory,
    };
    yield put(createProductCategorySuccess(successArgs));
    payload.onSuccess && payload.onSuccess(successArgs);
  } catch (error: any) {
    const failArgs: ApiError<ProductCategoryDTO> = {
      success: false,
      message: error.response?.data?.message || error.message || error.name,
      errorData: error.config?.data,
    };
    yield put(createProductCategoryFail(failArgs));
    payload.onFailure && payload.onFailure(failArgs);
  }
}

function* updateProductCategoryByKey({ payload }: any): Generator {
  try {
    const args: ProductCategoryProps = {
      categoryKey: payload.categoryKey,
      categoryCode: payload.categoryCode,
      categoryName: payload.categoryName,
      categoryDescription: payload.categoryDescription,
    };
    const productCategory = yield call(updateProductCategoryApi, args);
    const successActionArgs: ApiSuccess<any> = {
      success: true,
      message: 'Product category updated succcessfully',
      data: productCategory,
    };
    yield put(updateProductCategorySuccess(successActionArgs));
    payload.onSuccess && payload.onSuccess(successActionArgs);
  } catch (error: any) {
    const failArgs: ApiError<UpdateProductCategoryDTO> = {
      success: false,
      message: error.response?.data?.message,
      errorData: error.config?.data,
    };
    yield put(updateProductCategoryFail(failArgs));
    payload.onFailure && payload.onFailure(failArgs);
  }
}

function* deleteProductCategory({ payload }: any): Generator {
  try {
    const args: DeleteProductCategoryDTO = {
      categoryKey: payload.categoryKey,
    };
    const productCategory = yield call(deleteProductCategoryApi, args);
    const successActionArgs: ApiSuccess<any> = {
      success: true,
      message: 'Product category deleted succcessfully',
      data: productCategory,
    };
    yield put(deleteProductCategorySuccess(successActionArgs));
    payload.onSuccess && payload.onSuccess(successActionArgs);
  } catch (error: any) {
    const failArgs: ApiError<UpdateProductCategoryDTO> = {
      success: false,
      message: error.response?.data?.message || error.message || error.name,
      errorData: error.config?.data,
    };
    yield put(deleteProductCategoryFail(failArgs));
    payload.onFailure && payload.onFailure(failArgs);
  }
}

function* listProductCategory({ payload }: any): Generator {
  try {
    const productCategories = yield call(listProductCategoryApi, payload);
    yield put(
      listProductCategoriesSuccess({
        success: true,
        message: 'Product categories fetched succcessfully',
        data: productCategories,
      })
    );
  } catch (error: any) {
    yield put(
      listProductCategoriesFail({
        success: false,
        message: error.message,
        errorData: null,
      })
    );
  }
}

function* productCategorySaga() {
  yield takeLatest(CREATE_PRODUCT_CATEGORY, createProductCategory);
  yield takeLatest(LIST_PRODUCT_CATEGORIES, listProductCategory);
  yield takeLatest(UPDATE_PRODUCT_CATEGORY, updateProductCategoryByKey);
  yield takeLatest(DELETE_PRODUCT_CATEGORY, deleteProductCategory);
}

export default productCategorySaga;
