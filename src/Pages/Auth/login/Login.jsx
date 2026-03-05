import { Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { loginData } from "../../Services/login.service";
import { loginSchema } from "../../Schema/Login.schema";
import { useContext } from "react";
import { tokenContext } from "../../../context/tokenContext";

export default function Login() {
  let {setUserToken} = useContext(tokenContext);

  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  async function onSubmitForm(data) {
    // setIsError(false);
    // setIsLoading(false);
    try {
      let response = await loginData(data);
      // setIsLoading(true);
      toast.success(response.data.message);
      navigate("/");
      setUserToken(response.data.token);
      localStorage.setItem("token", response.data.token);
    } catch (err) {
      // setIsError(true);
      toast.error("Enter a valid data");
    }
  }

  return (
    <section className="py-10">
      <div className="max-w-100 md:max-w-1/3 lg:max-w-1/2 mx-auto">
        <h1 className="text-4xl font-bold text-center">Login</h1>
        <form
          onSubmit={handleSubmit(onSubmitForm)}
          className="bg-white shadow-2xl flex flex-col gap-4 mt-3 p-12 rounded-sm"
        >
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

          <Button isLoading={isSubmitting} type="submit" color="primary">
            Login
          </Button>
          <Link
            to={"/auth/signup"}
            className="text-xl text-sky-800 text-center"
          >
            Register Now ...
          </Link>
        </form>
      </div>
    </section>
  );
}
