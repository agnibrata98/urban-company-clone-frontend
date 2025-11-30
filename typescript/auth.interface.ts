// for login page
export interface LoginBody {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  accessToken: string;
  user: {
    _id: string;
    name: string;
    email: string;
    roleId: string;
    profilePic: string;
  };
}

export interface IRegisterUser {
  name: string;
  email: string;
  password: string;
  profilePic: string;
  roleId: string;
  verified: boolean;
  skills: string[];
  documents: string[];
  serviceArea: string[];
  availability: boolean;
  earnings: number;
  _id: string;
  addresses: [];
  createdAt: string;
  updatedAt: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  status: number;
  user: IRegisterUser;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  profilePic?: File | string;
  roleId?: string;
  success: boolean;
  message: string;
  status: number;
  user: IRegisterUser;
}


// for otp account verify
export interface IVerifyAccountProps {
    email: string,
    otp: string,
    message: string,
    success: boolean,
    status: number,
}
export interface VerifyAccountProps extends IVerifyAccountProps {
    user: IVerifyAccountProps
}

// for reset password link
export interface IResetPasswordLinkProps {
    email: string,
    message: string,
    success: boolean,
    status: number,
}
export interface ResetPasswordLinkProps extends IResetPasswordLinkProps {
    user: IResetPasswordLinkProps
}


// for reset password
// export interface IResetPasswordProps {
//     userId: string,
//     token: string,
//     password: string,
//     message: string,
//     status: number,
//     success: boolean,
// }

// export interface ResetPasswordProps extends IResetPasswordProps {
//     user: IResetPasswordProps
// }


// For sending to backend
export interface IResetPasswordRequest {
  userId: string;
  token: string;
  password: string;
  confirm_password?: string;
}

// For receiving from backend
export interface IResetPasswordResponse {
  status: number;
  success: boolean;
  message: string;
}


// for user profile data 
// export interface IUserProfileProps {
//     id: string,
//     name: string,
//     email: string,
//     phone: string,
//     address: string,
//     profileImage: string,
//     role: string,
//     isVerified: boolean,
//     createdAt: string,
//     updatedAt?:  string,
//     success?: boolean,
//     message?: string,
//     status?: number,
// }

// export interface UserProfileProps extends IUserProfileProps {
//     user: IUserProfileProps
// }

export interface IUserProfileProps {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  profileImage: string;
  role: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface UserProfileProps {
  success: boolean;
  message: string;
  user: IUserProfileProps;
  status?: number;
}



export interface IUserProfileUpdatePayload {
  name?: string;
  phone?: string;
  address?: string;
  password?: string;
  profileImage?: File;
}

export interface IUserProfileUpdateResponse {
  success: boolean;
  message: string;
  user: IUserProfileProps;
}