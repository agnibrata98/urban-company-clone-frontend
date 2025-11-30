import {
  useMutation,
  UseMutationResult,
  useQuery,
  UseQueryResult
} from "@tanstack/react-query";
import { useGlobalHooks } from "./globalHooks/globalHooks";
import { loginFn } from "@/api/functions/login.api";
import {
  LoginBody,
  LoginResponse,
  RegisterResponse,
  VerifyAccountProps
} from "@/typescript/auth.interface";
import { Cookies } from "react-cookie";
import { registerFn } from "@/api/functions/register.api";
import { verifyAccountFn } from "@/api/functions/verifyOtp.api";
import { fetchUserDashboard } from "@/api/functions/userDashboard.api";
import { logoutApi } from "@/api/functions/logout.api";

// for registration page(register mutation)
export const useRegisterMutation = (): UseMutationResult<
  RegisterResponse,
  unknown
> => {
  const { queryClient } = useGlobalHooks();
  // const cookie = new Cookies()
  return useMutation<RegisterResponse, void, unknown>({
    mutationFn: registerFn,
    onSuccess: res => {
      const { status, message } = res || {};
      if (status === 201) {
        // cookie.set("token", token, { path: "/", secure: true })
        console.log(res, "res");
      }
      queryClient.invalidateQueries({ queryKey: ["REGISTER"] });
    }
  });
};

// for account verify page(verify account mutation)
export const useVerifyAccountMutation = (): UseMutationResult<
  VerifyAccountProps,
  unknown
> => {
  const { queryClient } = useGlobalHooks();
  // const cookie = new Cookies()
  return useMutation<VerifyAccountProps, void, unknown>({
    mutationFn: verifyAccountFn,
    onSuccess: res => {
      const { status, message, success } = res || {};
      if (success) {
        console.log(res, "res");
      }
      queryClient.invalidateQueries({ queryKey: ["VERIFY-ACCOUNT"] });
    }
  });
};

// for login page
export const useLoginMutation = (): UseMutationResult<
  LoginResponse,
  unknown,
  LoginBody
> => {
  const cookie = new Cookies();
  const { queryClient } = useGlobalHooks();

  return useMutation<LoginResponse, unknown, LoginBody>({
    mutationFn: loginFn,

    onSuccess: res => {
      if (res.accessToken) {
        cookie.set("accessToken", res.accessToken, {
          path: "/",
          secure: false,
          domain: "localhost",
        });
        localStorage.setItem("accessToken", res.accessToken);
        localStorage.setItem("userId", res.user._id);
      }

      queryClient.invalidateQueries({ queryKey: ["USER"] });
    }
  });
};

// for reset password link page (get reset password link mutation)
// export const getResetPasswordLinkMutation = (): UseMutationResult<
//   ResetPasswordLinkProps,
//   unknown
// > => {
//   const { queryClient } = useGlobalHooks();
//   // const cookie = new Cookies()
//   return useMutation<ResetPasswordLinkProps, void, unknown>({
//     mutationFn: getResetPasswordLinkFn,
//     onSuccess: res => {
//       const { status, message, success } = res || {};
//       if (success) {
//         console.log(res, "res");
//       }
//       queryClient.invalidateQueries({ queryKey: ["RESET-PASSWORD-LINK"] });
//     }
//   });
// };

// for reset password page (reset password mutation)
// export const resetPasswordMutation = () => {
//   const { queryClient } = useGlobalHooks();

//   return useMutation<IResetPasswordResponse, Error, IResetPasswordRequest>({
//     mutationFn: resetPasswordFn,
//     onSuccess: res => {
//       const { status, message, success } = res || {};
//       if (success) {
//         console.log(res, "res");
//       }
//       queryClient.invalidateQueries({ queryKey: ["RESET-PASSWORD"] });
//     }
//   });
// };

// for getting user profile data
// export const userProfileQuery = (): UseQueryResult<
//   UserProfileProps,
//   unknown
// > => {
//   return useQuery({
//     queryKey: ["USER-PROFILE"],
//     queryFn: userProfileAPICall
//   });
// };

// for updating user profile data
// export const useUserUpdateProfileMutation = (): UseMutationResult<
//   IUserProfileUpdateResponse,
//   unknown,
//   FormData
// > => {
//   const { queryClient } = useGlobalHooks();

//   return useMutation<IUserProfileUpdateResponse, unknown, FormData>({
//     mutationFn: formData => userUpdateProfileFn(formData),
//     onSuccess: data => {
//       // Optional: refetch user profile data
//       queryClient.invalidateQueries({ queryKey: ["USER-PROFILE"] });
//       console.log(data);
//     }
//   });
// };

export const useUserDashboard = () =>
  useQuery({
    queryKey: ["USER_DASHBOARD"],
    queryFn: fetchUserDashboard
  });



  export const useLogout = () => {
  return useMutation({
    mutationFn: logoutApi,
  });
};