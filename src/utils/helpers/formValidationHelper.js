export function validatePassword(params) {
  if (params) {
    return false;
  } else {
    return 'Please Enter Password!';
  }
}

export function validatePhoneNumber(params, NoInputError, ValidError) {
  if (params) {
    const regex = /^\d{10}$/;
    if (regex.test(params)) {
      return false;
    } else {
      return ValidError || 'Please enter a valid mobile number!';
    }
  } else {
    return NoInputError || 'Please enter your mobile number!';
  }
}

export function validateName(params, NoInputError, ValidError) {
  if (params && params.trim() !== '') {
    const regex = /^[\u0900-\u0965a-zA-Z\s]+$/;
    if (regex.test(params)) {
      return false;
    } else {
      return ValidError || 'Please Enter Valid Input!';
    }
  } else {
    return NoInputError || 'Please Enter Input!';
  }
}

export function validateNumber(params, Error2, Error1) {
  // console.warn({params,CurrentLanguage})
  if (params) {
    var regex = /^\d+$/;
    if (regex.test(params)) {
      return false;
    } else {
      return Error1 || 'Please Enter Valid Number!';
    }
  } else {
    return Error2 || 'Please Enter Valid Input!';
  }
}

export function validateFloatNumber(params, Error2, Error1) {
  if (params) {
    var regex = /^\d+(\.\d+)?$/; // Regex for floating point number
    if (regex.test(params)) {
      return false;
    } else {
      return Error1 || 'Please Enter a Valid Number!';
    }
  } else {
    return Error2 || 'Please Enter Valid Input!';
  }
}

export function validateAmount(params, Error2, Error1) {
  if (params === '') {
    return Error2 || 'Please Enter Valid Input!';
  } else if (isNaN(params) || params <= 0) {
    return Error1 || 'Amount should be greater than zero and a valid amount!';
  } else {
    return false;
  }
}

export function validateNumberGTO(params, Error2, Error1) {
  // console.warn({params,CurrentLanguage})
  if (params) {
    var regex = /^\d+$/;
    if (regex.test(params)) {
      if (params > 0) {
        return false;
      } else {
        return Error1 || 'Please Enter Valid Number!';
      }
    } else {
      return Error1 || 'Please Enter Valid Number!';
    }
  } else {
    return Error2 || 'Please Enter Valid Input!';
  }
}

export function validateEmail(params) {
  if (params) {
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regex.test(params)) {
      return false;
    } else {
      return 'Please enter a valid email address.';
    }
  } else {
    return 'Please enter your email address.';
  }
}

export function validateAnyInput(params, ErrorMsg) {
  // console.log({params, ErrorMsg});

  if (params) {
    return false;
  } else {
    return ErrorMsg || 'Please Enter Input!';
  }
}

export function validateSelectedOptions(params, Error) {
  if (params) {
    return false;
  } else {
    return Error || 'Please Select Date!';
  }
}

export function validateSelectedDatesOptions(date1, date2) {
  if (date1 && date2) {
    return false;
  } else {
    return 'Please Select Date Range!';
  }
}

export function validateIFSCCode(params, ErrorMsg) {
  const ifscRegex = /^[A-Za-z]{4}0[A-Za-z0-9]{6}$/;

  if (params) {
    if (ifscRegex.test(params)) {
      return false;
    } else {
      return 'Invalid IFSC code!';
    }
  } else {
    return ErrorMsg || 'Please Enter Input!';
  }
}
export function ValidateStrongPassword(password) {
  if (!password) {
    return 'Please enter the password!';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters long!';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter!';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter!';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least one number!';
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Password must contain at least one special character!';
  }

  return null;
}
