export type Product = {
  productKey?: number;
  productCode: string;
  productName: string;
  productCategory: string;
  productSubCategory: string;
  productBufferStock: number;
};

export type ProductCategory = {
  productCategotyKey?: number;
  productCategoryCode: string;
  productCategoryName: string;
  productCategoryDescription?: string;
};

export type productSubCategory = {
  productSubCategoryKey?: number;
  productSubCategoryCode: string;
  productSubCategoryName: string;
  productSubCategoryDescription?: string;
  productCategotyKey: number;
};

export type Inventory = {
  inventoryKey?: number;
  inventoryCode: string;
  inventoryName: string;
  inventoryLocation: string;
  inventoryDescription: string;
};

export type InventoryAdjustmentTransactionType = 'Receive' | 'Return';

export type InventoryAdjustment = {
  inventoryAdjustmentKey?: number;
  inventoryAdjustmentCode: string;
  inventoryAdjustmentDate: Date;
  inventoryAdjustmentName: string;
  InventoryAdjustmentTransactionType: InventoryAdjustmentTransactionType;
  inventoryKey: number;
  inventoryAdjustmentCreatedBy: string;
};

export type Price = `Rs. ${number}`;

export type InventoryAdjustmentTransaction = {
  inventoryAdjustmentTransactionKey?: number;
  inventoryAdjustmentTransactionCode: string;
  inventoryAdjustmentTransactionProductKey: number;
  inventoryAdjustmentTransactionComment: string;
  inventoryAdjustmentTransactionProductQuantity: number;
  inventoryAdjustmentTransactionProductCost: Price | number;
  inventoryAdjustmentKey?: number;
};
