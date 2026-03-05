import { Button, Input, Radio, RadioGroup } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../Schema/Register.schema";
import { sendRegisterData } from "../../Services/register.service";
// import { Alert } from "@heroui/react";
// import { useState } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  // let [isError, setIsError] = useState(false);
  // let [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    mode: "onChange",
  });

  async function onSubmitForm(data) {
    // setIsError(false);
    // setIsLoading(false);
    try {
      let response = await sendRegisterData(data);
      // setIsLoading(true);
      toast.success(response.message);
      navigate("/auth/login");
    } catch (error) {
      // setIsError(true);
      toast.error("Enter a valid data");
    }
  }

  return (
    <section className="py-10">
      <div className="max-w-100 md:max-w-1/3 lg:max-w-1/2 mx-auto">
        <h1 className="text-4xl font-bold text-center">Register</h1>
        <form
          onSubmit={handleSubmit(onSubmitForm)}
          className="bg-white shadow-2xl flex flex-col gap-4 mt-3 p-12 rounded-sm"
        >
          {/* {isError ? (
            <Alert color="danger" title="Registration failed!" />
          ) : null}
          {isLoading ? (
            <Alert color="success" title="Registration successful!" />
          ) : null} */}

          <Input
            {...register("name")}
            label="name"
            type="text"
            variant="bordered"
          />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          <Input
            {...register("username")}
            label="username"
            type="text"
            variant="bordered"
          />
          {errors.name && <p className="text-red-500">{errors.username.message}</p>}
          <Input
            {...register("email")}
            label="email"
            type="email"
            variant="bordered"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
          <Input
            {...register("password")}
            label="password"
            type="password"
            variant="bordered"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
          <Input
            {...register("rePassword")}
            label="confirm password"
            type="password"
            variant="bordered"
          />
          {errors.rePassword && (
            <p className="text-red-500">{errors.rePassword.message}</p>
          )}
          <Input
            {...register("dateOfBirth")}
            label="dataOfBirth"
            type="date"
            variant="bordered"
          />
          {errors.dateOfBirth && (
            <p className="text-red-500">{errors.dateOfBirth.message}</p>
          )}
          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <RadioGroup {...field} label="gender">
                <Radio value="male">Male</Radio>
                <Radio value="female">Female</Radio>
              </RadioGroup>
            )}
          />
          {errors.gender && (
            <p className="text-red-500">{errors.gender.message}</p>
          )}
          <Button isLoading={isSubmitting} type="submit" color="primary">
            Register
          </Button>
          <Link to={"/auth/login"} className="text-xl text-sky-800 text-center">Already have an account? Login</Link>
        </form>
      </div>
    </section>
  );
}
