import { useForm } from 'react-hook-form';
import './FormStyles.css';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: number;
  termsAccepted: boolean;
}

const HookForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      age: undefined,
      termsAccepted: false,
    },
  });

  const password = watch('password');

  const onSubmit = async (data: FormValues) => {
    // Симуляція асинхронної операції (наприклад, відправка на сервер)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    console.log('React Hook Form Data:', data);
    alert('Форму успішно відправлено! Перевірте консоль для деталей.');
    reset();
  };

  return (
    <div className="form-container">
      <h2>Форма входу (React Hook Form)</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="form">
        <div className="form-group">
          <label htmlFor="rhf-firstName">Ім'я *</label>
          <input
            id="rhf-firstName"
            type="text"
            aria-label="Ім'я"
            aria-required="true"
            aria-invalid={errors.firstName ? 'true' : 'false'}
            className={errors.firstName ? 'error' : ''}
            {...register('firstName', {
              required: 'Ім\'я є обов\'язковим',
              minLength: {
                value: 2,
                message: 'Ім\'я має містити мінімум 2 символи',
              },
              maxLength: {
                value: 50,
                message: 'Ім\'я має містити максимум 50 символів',
              },
            })}
          />
          {errors.firstName && (
            <div className="error-message" role="alert">{errors.firstName.message}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rhf-lastName">Прізвище *</label>
          <input
            id="rhf-lastName"
            type="text"
            aria-label="Прізвище"
            aria-required="true"
            aria-invalid={errors.lastName ? 'true' : 'false'}
            className={errors.lastName ? 'error' : ''}
            {...register('lastName', {
              required: 'Прізвище є обов\'язковим',
              minLength: {
                value: 2,
                message: 'Прізвище має містити мінімум 2 символи',
              },
              maxLength: {
                value: 50,
                message: 'Прізвище має містити максимум 50 символів',
              },
            })}
          />
          {errors.lastName && (
            <div className="error-message" role="alert">{errors.lastName.message}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rhf-email">Електронна пошта *</label>
          <input
            id="rhf-email"
            type="email"
            aria-label="Електронна пошта"
            aria-required="true"
            aria-invalid={errors.email ? 'true' : 'false'}
            className={errors.email ? 'error' : ''}
            {...register('email', {
              required: 'Електронна пошта є обов\'язковою',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Невірний формат електронної пошти',
              },
            })}
          />
          {errors.email && (
            <div className="error-message" role="alert">{errors.email.message}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rhf-password">Пароль *</label>
          <input
            id="rhf-password"
            type="password"
            aria-label="Пароль"
            aria-required="true"
            aria-invalid={errors.password ? 'true' : 'false'}
            className={errors.password ? 'error' : ''}
            {...register('password', {
              required: 'Пароль є обов\'язковим',
              minLength: {
                value: 8,
                message: 'Пароль має містити мінімум 8 символів',
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Пароль має містити малі та великі літери, а також цифри',
              },
            })}
          />
          {errors.password && (
            <div className="error-message" role="alert">{errors.password.message}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rhf-confirmPassword">Підтвердження пароля *</label>
          <input
            id="rhf-confirmPassword"
            type="password"
            aria-label="Підтвердження пароля"
            aria-required="true"
            aria-invalid={errors.confirmPassword ? 'true' : 'false'}
            className={errors.confirmPassword ? 'error' : ''}
            {...register('confirmPassword', {
              required: 'Підтвердження пароля є обов\'язковим',
              validate: (value) =>
                value === password || 'Паролі не співпадають',
            })}
          />
          {errors.confirmPassword && (
            <div className="error-message" role="alert">{errors.confirmPassword.message}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rhf-age">Вік *</label>
          <input
            id="rhf-age"
            type="number"
            aria-label="Вік"
            aria-required="true"
            aria-invalid={errors.age ? 'true' : 'false'}
            className={errors.age ? 'error' : ''}
            {...register('age', {
              required: 'Вік є обов\'язковим',
              min: {
                value: 18,
                message: 'Ви повинні бути старше 18 років',
              },
              max: {
                value: 120,
                message: 'Будь ласка, введіть коректний вік',
              },
              valueAsNumber: true,
            })}
          />
          {errors.age && (
            <div className="error-message" role="alert">{errors.age.message}</div>
          )}
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              aria-label="Прийняти умови використання"
              aria-required="true"
              aria-invalid={errors.termsAccepted ? 'true' : 'false'}
              {...register('termsAccepted', {
                required: 'Ви повинні прийняти умови використання',
              })}
            />
            <span>Я приймаю умови використання *</span>
          </label>
          {errors.termsAccepted && (
            <div className="error-message" role="alert">{errors.termsAccepted.message}</div>
          )}
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Відправка...' : 'Увійти'}
        </button>
      </form>
    </div>
  );
};

export default HookForm;
