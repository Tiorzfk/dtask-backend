export const validate = (validator) => {
  return (req, res, next) => {
    try {
      validator(req);
      next();
    } catch (error) {
      next(error); // error akan diteruskan ke errorMiddleware
    }
  };
};
