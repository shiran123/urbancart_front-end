import * as yup from 'yup';
import { ProductCategory } from '../../types/product-types';

export const productCategorySchema = yup.object().shape({
  productCategoryCode: yup.string().required('Category code is required'),
  productCategoryName: yup.string().required('Category name is required'),
  productCategoryDescription: yup.string().optional(),
}) as yup.ObjectSchema<ProductCategory>;
