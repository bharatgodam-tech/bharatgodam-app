export const validateFirstName = (first: string) => {
    let error = '';
    if (!first) {
      error = 'First Name should not be empty';
    } else if (first.length < 4) {
      error = 'First Name should have at least 4 characters';
    } else if (/[^a-zA-Z\s]/.test(first)) {
      error = 'First Name should contain only letters';
    }
    return error;
  };
  
  export const validateLastName = (last: string) => {
    let error = '';
    if (/[^a-zA-Z\s]/.test(last)) {
      error = 'Last Name should contain only letters';
    }
    return error;
  };
  
  export const validPassword = (password: string) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    const c = regex.test(password);
    return c;
  };
  
  export const validatePhone = (phone: string) => {
    let error = '';
    if (!phone) {
      error = 'Invalid Phone Number';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(phone)) {
      error = 'Phone number should be a valid number';
    } else if (phone.length < 10) {
      error = 'Phone number must be of 10 digits';
    }
    return error;
  };
  
  export const validateEmail = (email: string) => {
    let error = '';
    if (!email) {
      error = 'Email should not be empty';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error = 'Email should be a valid email address';
    }
    return error;
  };
  
  export const validatePinCode = (pinlen: number) => {
    let error = '';
    if (pinlen !== 6) {
      error = 'Invalid PIN code';
    }
    return error;
  };
  
  export const validateWarehouseName = (name: string | number) => {
    let error = '';
    if (!name) {
      error = 'Warehouse Name should not be empty';
    } else if (name.length < 4) {
      error = 'Warehouse Name should have at least 4 characters';
    } else if (/[^a-zA-Z\s]/.test(name)) {
      error = 'Warehouse Name should contain only letters';
    }
    return error;
  };
  
  export const validateFullName = (name: string) => {
    let error = '';
    if (!name) {
      error = 'Name should not be empty';
    } else if (name.length < 4) {
      error = 'Name should have at least 4 characters';
    } else if (/[^a-zA-Z\s]/.test(name)) {
      error = 'Name should contain only letters';
    }
    return error;
  };