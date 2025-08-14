export const sanitizeInputChar = input => {
  if (input) {
    return input.replace(/[^a-zA-Z\s]/g, ''); // Remove characters other than Marathi characters, a-z, A-Z, and space
  }
};

export const sanitizeInputNumber = input => {
  if (input) {
    return input.replace(/\D/g, ''); // Remove non-digit characters
  }
};

export const sanitizeInputFlootingNumber = input => {
  if (input) {
    return input.replace(/[^\d.]/g, ''); // Remove non-digit and non-dot characters
  }
};

export const sanitizeInputEmail = input => {
  if (input) {
    return input.replace(/[^a-z0-9\s.-@]/g, '');
  }
};

export const sanitizeInputLocation = input => {
  if (input) {
    return input.replace(/[^\u0900-\u0971a-zA-Z0-9\s.-]/g, ''); // Remove characters other than allowed characters
  }
};

export const sanitizeInputCvarient = input => {
  if (input) {
    return input.replace(/[^\u0900-\u0971a-zA-Z0-9\s.\-()_]/g, ''); // Remove characters other than allowed characters
  }
};

export function ValidateAddress(params) {
  if (params) {
    // Updated regular expression to allow characters, numbers, and common address-related characters
    var regex = /^[a-zA-Z0-9\s\-\.,#]+$/;
    if (regex.test(params)) {
      return false;
    } else {
      return 'Please enter valid address!';
    }
  } else {
    return 'Please enter address!';
  }
}

export function sanitizePassword(password) {
  return password
    .replace(/\s/g, '') // remove all whitespace
    .replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF][\uDC00-\uDFFF])/g,
      '',
    ); // remove emoji
}
