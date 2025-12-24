import { useFormik } from 'formik';
import * as Yup from 'yup';
import './FormStyles.css';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  birthDate: string;
}

const FormikForm = () => {
  const validationSchema = Yup.object({
    firstName: Yup.string()
      .min(2, 'Ім\'я має містити мінімум 2 символи')
      .max(50, 'Ім\'я має містити максимум 50 символів')
      .required('Ім\'я є обов\'язковим'),
    lastName: Yup.string()
      .min(2, 'Прізвище має містити мінімум 2 символи')
      .max(50, 'Прізвище має містити максимум 50 символів')
      .required('Прізвище є обов\'язковим'),
    email: Yup.string()
      .email('Невірний формат електронної пошти')
      .required('Електронна пошта є обов\'язковою'),
    password: Yup.string()
      .min(8, 'Пароль має містити мінімум 8 символів')
      .matches(/[a-z]/, 'Пароль має містити принаймні одну малу літеру')
      .matches(/[A-Z]/, 'Пароль має містити принаймні одну велику літеру')
      .matches(/[0-9]/, 'Пароль має містити принаймні одну цифру')
      .required('Пароль є обов\'язковим'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Паролі не співпадають')
      .required('Підтвердження пароля є обов\'язковим'),
    phoneNumber: Yup.string()
      .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/, 
        'Невірний формат номера телефону')
      .required('Номер телефону є обов\'язковим'),
    birthDate: Yup.date()
      .max(new Date(), 'Дата народження не може бути в майбутньому')
      .required('Дата народження є обов\'язковою'),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber: '',
      birthDate: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log('Formik Form Data:', values);
      alert('Форму успішно відправлено! Перевірте консоль для деталей.');
      formik.resetForm();
    },
  });

  return (
    <div className="form-container">
      <h2>Реєстраційна форма (Formik + Yup)</h2>
      <form onSubmit={formik.handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="firstName">Ім'я *</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            aria-label="Ім'я"
            aria-required="true"
            aria-invalid={formik.touched.firstName && formik.errors.firstName ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
            className={formik.touched.firstName && formik.errors.firstName ? 'error' : ''}
          />
          {formik.touched.firstName && formik.errors.firstName ? (
            <div className="error-message" role="alert">{formik.errors.firstName}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Прізвище *</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            aria-label="Прізвище"
            aria-required="true"
            aria-invalid={formik.touched.lastName && formik.errors.lastName ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lastName}
            className={formik.touched.lastName && formik.errors.lastName ? 'error' : ''}
          />
          {formik.touched.lastName && formik.errors.lastName ? (
            <div className="error-message" role="alert">{formik.errors.lastName}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="email">Електронна пошта *</label>
          <input
            id="email"
            name="email"
            type="email"
            aria-label="Електронна пошта"
            aria-required="true"
            aria-invalid={formik.touched.email && formik.errors.email ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className={formik.touched.email && formik.errors.email ? 'error' : ''}
          />
          {formik.touched.email && formik.errors.email ? (
            <div className="error-message" role="alert">{formik.errors.email}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль *</label>
          <input
            id="password"
            name="password"
            type="password"
            aria-label="Пароль"
            aria-required="true"
            aria-invalid={formik.touched.password && formik.errors.password ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className={formik.touched.password && formik.errors.password ? 'error' : ''}
          />
          {formik.touched.password && formik.errors.password ? (
            <div className="error-message" role="alert">{formik.errors.password}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Підтвердження пароля *</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            aria-label="Підтвердження пароля"
            aria-required="true"
            aria-invalid={formik.touched.confirmPassword && formik.errors.confirmPassword ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
            className={formik.touched.confirmPassword && formik.errors.confirmPassword ? 'error' : ''}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
            <div className="error-message" role="alert">{formik.errors.confirmPassword}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Номер телефону *</label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            placeholder="+380XXXXXXXXX"
            aria-label="Номер телефону"
            aria-required="true"
            aria-invalid={formik.touched.phoneNumber && formik.errors.phoneNumber ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phoneNumber}
            className={formik.touched.phoneNumber && formik.errors.phoneNumber ? 'error' : ''}
          />
          {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
            <div className="error-message" role="alert">{formik.errors.phoneNumber}</div>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="birthDate">Дата народження *</label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            aria-label="Дата народження"
            aria-required="true"
            aria-invalid={formik.touched.birthDate && formik.errors.birthDate ? 'true' : 'false'}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.birthDate}
            className={formik.touched.birthDate && formik.errors.birthDate ? 'error' : ''}
          />
          {formik.touched.birthDate && formik.errors.birthDate ? (
            <div className="error-message" role="alert">{formik.errors.birthDate}</div>
          ) : null}
        </div>

        <button type="submit" className="submit-button">
          Зареєструватися
        </button>
      </form>
    </div>
  );
};

export default FormikForm;
