import FormikControl from "@/components/form/FormikControl";
import { Button } from "@/components/ui/button";

import { Form, Formik } from "formik";
import { Eye, EyeOff, Loader } from "lucide-react";
import { useState } from "react";
import { validationSchema, onSubmit, initialValues } from "./core";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible((prevState) => !prevState);
  };

  const navigate = useNavigate();

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* دایره‌های رنگی پشت شیشه (بدون اینها افکت گلس دیده نمی‌شود) */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-cyan-400/60 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-fuchsia-500/50 blur-2xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-32 w-32 rounded-full bg-amber-300/50 blur-2xl" />

      {/* کارت شیشه‌ای */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/30 bg-white/10 p-8 shadow-[0_8px_40px_rgba(0,0,0,0.2)] backdrop-blur-2xl dark:border-white/15 dark:bg-white/5 sm:p-10">
        {/* بازتاب نور */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
        <div className="pointer-events-none absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        <div className="relative">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-black/60 dark:text-white">
              ورود به حساب
            </h1>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => onSubmit(values, navigate)}
          >
            {(formik) => (
              <Form>
                <FormikControl
                  control="input"
                  name="phone"
                  label="شماره همراه"
                  placeholder="09123456789"
                />
                <div className="relative transition-all duration-200">
                  <FormikControl
                    control="input"
                    name="password"
                    label="رمز عبور"
                    type={isVisible ? "text" : "password"}
                    placeholder="رمز عبور را وارد کنید"
                  />
                  <button
                    type="button"
                    onClick={toggleVisibility}
                    aria-label={isVisible ? "پنهان کردن رمز" : "نمایش رمز"}
                    className="absolute left-3 top-10 rounded-md p-1 text-black/40 transition hover:bg-white/30 hover:text-black/70 dark:text-white/60 dark:hover:text-white"
                  >
                    {isVisible ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <FormikControl
                  control="switch"
                  name="remember"
                  label="مرا به خاطر بسپارید"
                />
                <Button
                  type="submit"
                  className="h-12 w-full rounded-2xl border border-white/40 bg-white/30 font-semibold text-black/80 shadow-lg shadow-black/10 backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/50 active:translate-y-0 disabled:translate-y-0 disabled:opacity-70 dark:border-white/20 dark:bg-white/10 dark:text-white hover:dark:bg-white/20"
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? (
                    <div className="flex items-center gap-3">
                      <p>لطفا منتظر بمانید</p>
                      <Loader className="animate-spin" />
                    </div>
                  ) : (
                    <p>ورود</p>
                  )}
                </Button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;