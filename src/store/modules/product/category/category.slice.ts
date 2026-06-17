import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import {
  createProductCategory,
  createProductCategoryFail,
  createProductCategorySuccess,
  deleteProductCategory,
  deleteProductCategoryFail,
  deleteProductCategorySuccess,
  listProductCategories,
  listProductCategoriesFail,
  listProductCategoriesSuccess,
  updateProductCategory,
  updateProductCategoryFail,
  updateProductCategorySuccess,
} from './category.action';
import { getInitialState } from '../../../store.common';
import { stateType } from '../../../store.constant';
import { ApiError, ApiResponse, ApiSuccess } from '../../../../types/api-types';
import {
  DeleteProductCategoryDTO,
  ProductCategoryDTO,
  UpdateProductCategoryDTO,
} from '../../../../modules/product/types/product-types';
import { filterObject } from '../../../../types/common-types';

const initialState = {
  productCategoryFilters: getInitialState(stateType.filter),
  listProductCategory: getInitialState(stateType.pagination),
  createProductCategory: getInitialState(stateType.basic),
  updateProductCategory: getInitialState(stateType.basic),
  deleteProductCategory: getInitialState(stateType.basic),
  selectProductCategory: getInitialState(stateType.basic),
};

const productCategorySlice = createSlice({
  name: 'productCategory',
  initialState,
  reducers: {
    setProductCategoryFilters: (state, action: PayloadAction<filterObject>) => {
      state.productCategoryFilters = action.payload;
    },
    clearProductCategoryFilters: (state) => {
      state.productCategoryFilters = getInitialState(stateType.filter);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProductCategory, (state) => {
        state.createProductCategory = {
          ...state.createProductCategory,
          loading: true,
        };
      })
      .addCase(
        createProductCategorySuccess,
        (state, action: PayloadAction<ApiSuccess<any>>) => {
          state.createProductCategory = {
            ...state.createProductCategory,
            loading: false,
            hasError: false,
            error: null,
            data: action.payload,
          };
        }
      )
      .addCase(
        createProductCategoryFail,
        (state, action: PayloadAction<ApiError<ProductCategoryDTO>>) => {
          state.createProductCategory = {
            ...state.createProductCategory,
            loading: false,
            hasError: true,
            error: action.payload.message,
            data: action.payload,
          };
        }
      )
      .addCase(listProductCategories, (state) => {
        state.listProductCategory = {
          ...state.listProductCategory,
          loading: true,
        };
      })
      .addCase(
        listProductCategoriesSuccess,
        (state, action: PayloadAction<ApiSuccess<object[]>>) => {
          state.listProductCategory = {
            ...state.listProductCategory,
            loading: false,
            data: action.payload.data,
            meta: action.payload.meta,
          };
        }
      )
      .addCase(
        listProductCategoriesFail,
        (state, action: PayloadAction<ApiError<null>>) => {
          state.listProductCategory = {
            ...state.listProductCategory,
            loading: false,
            hasError: true,
            error: action.payload.message,
            data: action.payload,
          };
        }
      )
      .addCase(updateProductCategory, (state) => {
        state.updateProductCategory = {
          ...state.updateProductCategory,
          loading: true,
        };
      })
      .addCase(
        updateProductCategorySuccess,
        (state, action: PayloadAction<ApiSuccess<any>>) => {
          // console.log({ Success_Payload: action.payload });
          state.updateProductCategory = {
            // ...state.updateProductCategory,
            loading: false,
            hasError: false,
            error: null,
            data: action.payload,
          };
        }
      )
      .addCase(
        updateProductCategoryFail,
        (state, action: PayloadAction<ApiError<UpdateProductCategoryDTO>>) => {
          console.log({ Payload: action.payload });
          state.updateProductCategory = {
            ...state.updateProductCategory,
            loading: false,
            hasError: true,
            error: action.payload.message,
            data: action.payload,
          };
        }
      )
      .addCase(deleteProductCategory, (state) => {
        state.deleteProductCategory = {
          ...state.deleteProductCategory,
          loading: true,
        };
      })
      .addCase(
        deleteProductCategorySuccess,
        (state, action: PayloadAction<ApiSuccess<any>>) => {
          state.deleteProductCategory = {
            ...state.deleteProductCategory,
            loading: false,
            hasError: false,
            error: null,
            data: action.payload,
          };
        }
      )
      .addCase(
        deleteProductCategoryFail,
        (state, action: PayloadAction<ApiError<DeleteProductCategoryDTO>>) => {
          state.deleteProductCategory = {
            ...state.deleteProductCategory,
            loading: false,
            hasError: true,
            error: action.payload.message,
            data: action.payload,
          };
        }
      );
  },
});

export const { setProductCategoryFilters } = productCategorySlice.actions;
const { reducer } = productCategorySlice;
export default reducer;
