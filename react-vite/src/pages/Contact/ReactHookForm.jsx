import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod"; // or 'zod/v4'

const ReactHookForm = () => {
  const schema = z.object({
    name: z.string().min(2, { message: "Required" }),
    email: z.email(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const HandleSubmitData = (data) => {
    console.log("data", data);
  };

  return (
    <div className=" p-10">
      <form
        onSubmit={handleSubmit(HandleSubmitData)}
        className=" flex flex-col gap-5"
      >
        <h1 className=" text-[38px] text-center">React Hook Form</h1>

        <div className=" flex flex-col gap-3">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            className=" py-2 pl-2 outline-none border rounded-lg"
            placeholder="Enter your name.."
            {...register("name")} // name: revamp
          />
          {errors.name?.message && <p>{errors.name?.message}</p>}
        </div>

        <div className=" flex flex-col gap-3">
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            name="email"
            id="email"
            className="py-2 pl-2 outline-none border rounded-lg"
            placeholder="Enter your email..."
            {...register("email")} // email: revamp@gamil.com
          />
          {errors.email?.message && <p>{errors.email?.message}</p>}
        </div>

        <button
          type="submit"
          className=" py-2 px-6 rounded-lg bg-green-600 text-white"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ReactHookForm;
