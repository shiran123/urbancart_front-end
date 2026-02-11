import { useState } from 'react';
import Modal from '../../../components/common/modal';
import LabeledInput from '../../../components/form-items/labeled-input';
import { ProductCategory } from '../types/product-types';
import { useForm } from 'react-hook-form';
import { IoIosAddCircleOutline } from 'react-icons/io';
import LabeledTextarea from '../../../components/form-items/labeled-textarea';
import Button from '../../../components/form-items/button';

const Category = () => {
  const [openProductCategoryModal, setOpenProductCategoryModal] =
    useState<boolean>(false);
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isValid },
  } = useForm<ProductCategory>({
    mode: 'onChange',
    // resolver: yupResolver(loginValidationSchema),
  });
  return (
    <div>
      <h2>Product Category</h2>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold m-4 py-2 px-4 border border-blue-700 rounded"
        onClick={() => setOpenProductCategoryModal(true)}
      >
        Add Product Category
      </button>
      <Modal
        visible={openProductCategoryModal}
        title="Add Product Category"
        onClose={() => setOpenProductCategoryModal(false)}
        icon={<IoIosAddCircleOutline />}
      >
        <section className="mt-4">
          <form>
            <div>
              <LabeledInput<ProductCategory>
                label="Category code"
                name="productCategoryCode"
                type="text"
                placeholder="Enter category code"
                register={register}
                required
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
              <Button type="submit" label="Add Category" />
              <Button label="Reset" onClick={() => reset()} />
            </div>
          </form>
        </section>
        <section></section>
      </Modal>
    </div>
  );
};

export default Category;
