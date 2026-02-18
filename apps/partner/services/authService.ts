export const sendOtp = async (phone: string) => {
  console.log("Sending OTP to", phone);
  return { success: true };
};

export const verifyOtp = async (otp: string) => {
  if (otp === "123456") {
    return { success: true };
  }
  return { success: false, error: "Invalid OTP" };
};
