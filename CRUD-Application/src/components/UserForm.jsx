import { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

function UserForm({ addUser, editData, isEdit }) {
  const schema = Yup.object({
    name: Yup.string()
      .required("Name is required").min(3,"Name must be minimum 3 characters"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    age: Yup.number()
      .typeError("Age must be number")
      .required("Age is required"),
  });
  const {register, handleSubmit, reset, setValue, formState: { errors },} = useForm({ resolver: yupResolver(schema),});
  useEffect(() => {
    if (editData) {
      setValue("name", editData.name);
      setValue("email", editData.email);
      setValue("age", editData.age);
    }
  }, [editData, setValue]);

  const onSubmit = (data) => {
    addUser(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 bg-white p-5 rounded-lg shadow"
    >
      <div>
        <input type="text" placeholder="Enter Name" {...register("name")} className="w-full border p-3 rounded-lg"/>
        {errors.name && (<p className="text-red-500"> {errors.name.message}</p>)}
      </div>
      <div>
        <input type="email" placeholder="Enter Email" {...register("email")} className="w-full border p-3 rounded-lg"/>
        {errors.email && (<p className="text-red-500"> {errors.email.message}</p>)}
      </div>
      <div>
        <input type="number" placeholder="Enter Age" {...register("age")} className="w-full border p-3 rounded-lg"/>
        {errors.age && ( <p className="text-red-500"> {errors.age.message}</p>)}
      </div>
      <button type="submit" className={"text-white px-5 py-3 rounded-lg bg-amber-500"}>
        {isEdit ? "Update" : "Save"}
      </button>
    </form>
  );
}

export default UserForm;