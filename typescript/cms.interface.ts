export interface CategoryItem {
  _id: string;
  name: string;
  subcategories: string[];
  icon: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface BrowseCategoriesResponse {
  success: boolean;
  message: string;
  data: CategoryItem[];
}


export interface IService {
  _id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  estimatedDuration: string;
  createdAt: string;
  updatedAt: string;
}

export interface IServiceCategoryResponse {
  success: boolean;
  message: string;
  data: IService[];
}




// types/service.ts
export interface IService {
  _id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  estimatedDuration: string;
  createdAt: string;
  updatedAt: string;
}

export interface IServiceResponse {
  success: boolean;
  message: string;
  data: IService[];
}
