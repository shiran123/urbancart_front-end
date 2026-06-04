import { request } from '../../../../services/api';
import { EndPoint } from '../../../../constant/end-point';
import {
  DeleteProductCategoryDTO,
  ListProductCategoryDTO,
  ProductCategoryProps,
  TypicalDTO,
} from '../../../../modules/product/types/product-types';

export const createProductCategoryApi = async (data: ProductCategoryProps) => {
  return request({
    method: 'post',
    data: data,
    action: `${EndPoint.CREATE_PRODUCT_CATEGORY}`,
  });
};

export const updateProductCategoryApi = async (data: ProductCategoryProps) => {
  return request({
    method: 'put',
    data: data,
    action: `${EndPoint.UPDATE_PRODUCT_CATEGORY}`,
  });
};

export const deleteProductCategoryApi = async (
  data: DeleteProductCategoryDTO
) => {
  return request({
    method: 'delete',
    data: data,
    action: `${EndPoint.DELETE_PRODUCT_CATEGORY}/${data.categoryKey}`,
  });
};

export const listProductCategoryApi = async (data: any) => {
  return request({
    method: 'post',
    data,
    action: `${EndPoint.LIST_PRODUCT_CATEGORY}?page=${
      data.currentPage || 1
    }&limit=${data.noOfRowsPerPage || 10}`,
  });
};
