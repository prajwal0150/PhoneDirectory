export const validateForm = (data) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const nameRegex = /^[A-Za-z ]+$/;

  if (!data.FirstName.trim()) {
    return "First Name is required";
  }

  if (!nameRegex.test(data.FirstName)) {
    return "First Name should contain only letters";
  }

  if (!data.LastName.trim()) {
    return "Last Name is required";
  }

  if (!nameRegex.test(data.LastName)) {
    return "Last Name should contain only letters";
  }

  if (!emailRegex.test(data.Email)) {
    return "Invalid Email";
  }

  if (!data.Company.trim()) {
    return "Company is required";
  }

  if (!data.Address.trim()) {
    return "Address is required";
  }

  return "";
};