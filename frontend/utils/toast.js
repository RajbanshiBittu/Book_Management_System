import toast from "react-hot-toast";


export const showSuccess = (message, options = {}) => {
    toast.success(message, {
        duration: 3000,
        ...options,
    });
};


export const showError = (message, options = {}) => {
    toast.error(message, {
        duration: 3000,
        ...options,
    });
};


export const showLoading = (message, options = {}) => {
  return toast.loading(message, options);
};


export const updateToast = (toastId, options) => {
    toast(options.message || "", {
        id: toastId,
        ...options,
  });
};

export default {
    showSuccess,
    showError,
    showLoading,
    updateToast
}
