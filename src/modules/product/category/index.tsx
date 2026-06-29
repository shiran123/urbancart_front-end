import { useEffect, useState } from 'react';
import Modal from '../../../components/common/modal';
import LabeledInput from '../../../components/form-items/labeled-input';
import {
  ProductCategory,
  ProductCategoryProps,
  UpdateProductCategoryDTO,
} from '../types/product-types';
import { useForm } from 'react-hook-form';
import { IoIosAddCircleOutline } from 'react-icons/io';
import LabeledTextarea from '../../../components/form-items/labeled-textarea';
import { productCategorySchema } from './validations/product-category-schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import {
  createProductCategory,
  deleteProductCategory,
  listProductCategories,
  updateProductCategory,
} from '../../../store/modules/product/category/category.action';
import {
  customPayload,
  filterObject,
  formModelOperator,
} from '../../../types/common-types';
import {
  AlertDTO,
  AlertType,
} from '../../../components/common/alert/types/common';
import Alert from '../../../components/common/alert';
import Button from '../../../components/common/button';
import { RootState } from '../../../store/store';
import { FcEmptyFilter } from 'react-icons/fc';
import Table from '../../../components/common/table';
import { setProductCategoryFilters } from '../../../store/modules/product/category/category.slice';
import { generateCode } from '../../../services/common';
import useColumnConfiguration from './column-configuration';
import { FaRegEdit } from 'react-icons/fa';
import SearchInput from '../../../components/common/search-input';

const Category = () => {
  const dispatch = useDispatch();
  const {
    createProductCategory: createProductCategoryState,
    listProductCategory: listProductCategoriesState,
    productCategoryFilters,
    updateProductCategory: updateProductCategoryState,
    deleteProductCategory: deleteProductCategoryState,
  } = useSelector((state: RootState) => state.productCategorySlice);
  const [successAlert, setSuccessAlert] = useState<AlertDTO>({
    show: false,
    message: undefined,
  });
  const [failAlert, setFailAlert] = useState<AlertDTO>({
    show: false,
    message: undefined,
  });
  const [deleteWarningAlert, setDeleteWarningAlert] = useState<AlertDTO>({
    show: false,
    message: undefined,
  });
  const [operator, setOperator] = useState<formModelOperator>({
    status: false,
    type: null,
  });
  const columns = useColumnConfiguration(setOperator, setDeleteWarningAlert);
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isValid },
  } = useForm<ProductCategory>({
    mode: 'onChange',
    resolver: yupResolver(productCategorySchema),
    defaultValues: {
      productCategoryCode: '',
      productCategoryName: '',
      productCategoryDescription: '',
    },
  });
  useEffect(() => {
    dispatch(listProductCategories(productCategoryFilters));
  }, [productCategoryFilters, operator, successAlert, failAlert]);
  useEffect(() => {
    if (operator.status) {
      if (operator.type === 'add' || operator.type === 'edit') {
        reset(
          operator.initialValues
            ? {
                productCategoryCode:
                  operator.initialValues.productCategoryCode ?? '',
                productCategoryName:
                  operator.initialValues.productCategoryName ?? '',
                productCategoryDescription:
                  operator.initialValues.productCategoryDescription ?? '',
              }
            : {
                productCategoryCode: generateCode('PCC'),
                productCategoryName: '',
                productCategoryDescription: '',
              }
        );
      } else if (operator.type === 'delete') {
        dispatch(
          deleteProductCategory({
            categoryKey: Number(operator.initialValues?.productCategoryKey),
            onSuccess(data) {
              setOperator({
                status: false,
                type: null,
                initialValues: undefined,
              });
              setDeleteWarningAlert({ show: false, message: undefined });
              setSuccessAlert({
                show: true,
                message: 'Product category deleted successfully',
              });
            },
            onFailure(error) {
              setFailAlert({ show: true, message: error.message });
            },
          })
        );
        // console.log({ operator });
      }
    }
  }, [operator, reset]);

  const onSubmit = (formData: ProductCategory) => {
    if (operator.type === 'add') {
      const formDataProps: customPayload<ProductCategoryProps> = {
        categoryCode: formData.productCategoryCode,
        categoryName: formData.productCategoryName,
        categoryDescription: formData.productCategoryDescription,
        onSuccess(data) {
          setOperator({ status: false, type: null, initialValues: undefined });
          setSuccessAlert({
            show: true,
            message: 'Product category created successfully',
          });
        },
        onFailure(error) {
          setFailAlert({ show: true, message: error.message });
        },
      };
      dispatch(createProductCategory(formDataProps));
      setOperator({ status: false, type: 'add' });
    } else if (operator.type === 'edit') {
      const formDataProps: customPayload<UpdateProductCategoryDTO> = {
        categoryKey: Number(operator.initialValues?.productCategoryKey),
        categoryCode: formData.productCategoryCode,
        categoryName: formData.productCategoryName,
        categoryDescription: formData.productCategoryDescription,
        onSuccess(data) {
          setOperator({ status: false, type: null, initialValues: undefined });
          setSuccessAlert({
            show: true,
            message: 'Product category updated successfully',
          });
        },
        onFailure(error) {
          setFailAlert({ show: true, message: error.message });
        },
      };
      dispatch(updateProductCategory(formDataProps));
      setOperator({ status: false, type: 'edit' });
    }
  };

  const modifyFilters = (filters: filterObject) => {
    dispatch(setProductCategoryFilters(filters));
  };

  return (
    <div className="flex flex-col h-full">
      <section className="flex items-center justify-between bg-[#edf2f5]">
        <h2 className="text-3xl mx-4">Product Category</h2>
        <SearchInput />
        <div className="flex items-center">
          <Button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold m-2 py-2 px-4 border border-blue-700 rounded"
            onClick={() => setOperator({ status: true, type: 'add' })}
            label="Add"
          />

          <FcEmptyFilter className="mx-2" />
          {/* <FcFilledFilter /> */}
        </div>
      </section>
      <section className="bg-white flex-1">
        <Table
          columns={columns}
          data={listProductCategoriesState.data?.data || []}
          noOfPages={listProductCategoriesState.data?.meta?.totalPages}
          limit={listProductCategoriesState.data?.meta?.limit}
          receiveUpdates={(obj) => modifyFilters(obj)}
          total={listProductCategoriesState.data?.meta?.total}
          noDataClearFiltersHandler={() => {
            dispatch(setProductCategoryFilters({}));
          }}
          configCurrentPage={listProductCategoriesState.data?.meta?.page}
        />
      </section>
      <Modal
        visible={operator.status && operator.type !== 'delete'}
        title={`${(operator.type ?? ('Add' as String))[0].toUpperCase()}${(
          operator.type ?? ('Add' as String)
        ).slice(1)} Product Category`}
        onClose={() => setOperator({ status: false, type: null })}
        icon={
          operator.type === 'add' ? <IoIosAddCircleOutline /> : <FaRegEdit />
        }
      >
        <section className="mt-4">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <LabeledInput<ProductCategory>
                label="Category code"
                name="productCategoryCode"
                type="text"
                placeholder="Enter category code"
                register={register}
                required
                disabled
                error={!!errors.productCategoryCode}
                errorMessage={errors.productCategoryCode?.message}
              />
              <LabeledInput<ProductCategory>
                label="Category name"
                name="productCategoryName"
                type="text"
                placeholder="Enter category name"
                register={register}
                required
                error={!!errors.productCategoryName}
                errorMessage={errors.productCategoryName?.message}
              />
              <LabeledTextarea<ProductCategory>
                label="Category description"
                name="productCategoryDescription"
                placeholder="Enter category description"
                register={register}
                error={!!errors.productCategoryDescription}
                errorMessage={errors.productCategoryDescription?.message}
              />
            </div>
            <div className="flex justify-end gap-4">
              <Button
                type="submit"
                label={`${(operator.type ??
                  ('Add' as String))[0].toUpperCase()}${(
                  operator.type ?? ('Add' as String)
                ).slice(1)} Category`}
              />
              <Button label="Reset" onClick={() => reset()} />
            </div>
          </form>
        </section>
        <section></section>
      </Modal>
      {successAlert.show && (
        <Alert
          type={AlertType.SUCCESS}
          config={{
            message: successAlert.message,
            process: {
              label: 'ok',
              onClick() {
                setSuccessAlert({ show: false, message: undefined });
              },
            },
          }}
        />
      )}
      {failAlert.show && (
        <Alert
          type={AlertType.ERROR}
          config={{
            message: failAlert.message,
            process: {
              label: 'Retry',
              onClick() {
                if (operator.type === 'add') {
                  const { categoryCode, categoryName, categoryDescription } =
                    JSON.parse(createProductCategoryState.data?.errorData);
                  dispatch(
                    createProductCategory({
                      categoryCode,
                      categoryName,
                      categoryDescription,
                      onSuccess: (data) => {
                        setFailAlert({ show: false, message: undefined });
                        setSuccessAlert({
                          show: true,
                          message: data.message,
                        });
                      },
                      onFailure: (error) => {
                        setFailAlert({ show: true, message: error.message });
                      },
                    })
                  );
                } else if (operator.type === 'edit') {
                  const {
                    categoryKey,
                    categoryCode,
                    categoryName,
                    categoryDescription,
                  } = JSON.parse(updateProductCategoryState.data?.errorData);
                  dispatch(
                    updateProductCategory({
                      categoryKey,
                      categoryCode,
                      categoryName,
                      categoryDescription,
                      onSuccess: (data) => {
                        setFailAlert({ show: false, message: undefined });
                        setSuccessAlert({
                          show: true,
                          message: data.message,
                        });
                      },
                      onFailure: (error) => {},
                    })
                  );
                } else if (operator.type === 'delete') {
                  const { categoryKey } = JSON.parse(
                    deleteProductCategoryState.data?.errorData
                  );
                  dispatch(
                    deleteProductCategory({
                      categoryKey,
                      onSuccess: (data) => {
                        setFailAlert({ show: false, message: undefined });
                        setSuccessAlert({
                          show: true,
                          message: data.message,
                        });
                      },
                      onFailure: (error) => {
                        setFailAlert({ show: true, message: error.message });
                      },
                    })
                  );
                }
              },
            },
            cancel: {
              label: 'Cancel',
              onClick() {
                setFailAlert({ show: false, message: undefined });
              },
            },
          }}
        />
      )}
      {deleteWarningAlert.show && (
        <Alert
          type={AlertType.WARNING}
          config={{
            message: deleteWarningAlert.message,
            process: {
              label: 'Delete',
              onClick() {
                setOperator({
                  status: true,
                  type: 'delete',
                  initialValues: {
                    productCategoryKey: deleteWarningAlert.data.categoryKey,
                  },
                });
              },
            },
            cancel: {
              label: 'Cancel',
              onClick() {
                setDeleteWarningAlert({ show: false, message: undefined });
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default Category;
