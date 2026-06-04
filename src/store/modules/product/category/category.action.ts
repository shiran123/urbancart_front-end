import { createAction } from '@reduxjs/toolkit';
import {
  CREATE_PRODUCT_CATEGORY,
  CREATE_PRODUCT_CATEGORY_FAIL,
  CREATE_PRODUCT_CATEGORY_SUCCESS,
  DELETE_PRODUCT_CATEGORY,
  DELETE_PRODUCT_CATEGORY_FAIL,
  DELETE_PRODUCT_CATEGORY_SUCCESS,
  LIST_PRODUCT_CATEGORIES,
  LIST_PRODUCT_CATEGORIES_FAIL,
  LIST_PRODUCT_CATEGORIES_SUCCESS,
  UPDATE_PRODUCT_CATEGORY,
  UPDATE_PRODUCT_CATEGORY_FAIL,
  UPDATE_PRODUCT_CATEGORY_SUCCESS,
} from './category.constant';
import {
  DeleteProductCategoryDTO,
  ListProductCategoryDTO,
  ProductCategoryDTO,
  ProductCategoryProps,
  UpdateProductCategoryDTO,
} from '../../../../modules/product/types/product-types';
import { ApiError, ApiResponse, ApiSuccess } from '../../../../types/api-types';
import { customPayload } from '../../../../types/common-types';

export const createProductCategory = createAction<
  customPayload<ProductCategoryProps> | ProductCategoryProps
>(CREATE_PRODUCT_CATEGORY);

export const createProductCategorySuccess = createAction<ApiSuccess<any>>(
  CREATE_PRODUCT_CATEGORY_SUCCESS
);

export const createProductCategoryFail = createAction<
  ApiError<ProductCategoryDTO>
>(CREATE_PRODUCT_CATEGORY_FAIL);

export const listProductCategories = createAction<ListProductCategoryDTO>(
  LIST_PRODUCT_CATEGORIES
);

export const listProductCategoriesSuccess = createAction<ApiSuccess<any>>(
  LIST_PRODUCT_CATEGORIES_SUCCESS
);

export const listProductCategoriesFail = createAction<ApiError<null>>(
  LIST_PRODUCT_CATEGORIES_FAIL
);

export const updateProductCategory = createAction<
  customPayload<UpdateProductCategoryDTO> | UpdateProductCategoryDTO
>(UPDATE_PRODUCT_CATEGORY);

export const updateProductCategorySuccess = createAction<ApiSuccess<any>>(
  UPDATE_PRODUCT_CATEGORY_SUCCESS
);

export const updateProductCategoryFail = createAction<
  ApiError<UpdateProductCategoryDTO>
>(UPDATE_PRODUCT_CATEGORY_FAIL);

export const deleteProductCategory = createAction<
  customPayload<DeleteProductCategoryDTO> | DeleteProductCategoryDTO
>(DELETE_PRODUCT_CATEGORY);

export const deleteProductCategorySuccess = createAction<ApiSuccess<any>>(
  DELETE_PRODUCT_CATEGORY_SUCCESS
);

export const deleteProductCategoryFail = createAction<
  ApiError<DeleteProductCategoryDTO>
>(DELETE_PRODUCT_CATEGORY_FAIL);
