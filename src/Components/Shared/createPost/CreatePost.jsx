import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Button,
  Image,
  Input,
} from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { tokenContext } from "../../../context/tokenContext";
import { IoMdImages } from "react-icons/io";
import { useForm } from "react-hook-form";
import axios from "axios";
import { BaseUrl } from "../../../env/env.enviroment";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function CreatePost() {
  let { userData, userToken } = useContext(tokenContext);

  let [selectedFile, setSelectedFile] = useState(null);

  let [imgSrc, setImgSrc] = useState(null);

  function getImageFile(e) {
    setSelectedFile(e.target.files[0]);
    setImgSrc(URL.createObjectURL(e.target.files[0]));
  }

  let inputFile = useRef();

  let { register, handleSubmit, reset } = useForm({
    defaultValues: {
      body: "",
    },
  });

  function submitForm(data) {
    const fd = new FormData();
    fd.append("body", data.body);
    fd.append("image", selectedFile);
    mutate(fd);
  }

  async function createUserPost(formData) {
    let { data } = await axios.post(`${BaseUrl}posts`, formData, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    return data;
  }

  const queryClient = useQueryClient();

  let { mutate } = useMutation({
    mutationFn: createUserPost,
    onSuccess: (data) => {
      console.log(data);
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
      queryClient.invalidateQueries({
        queryKey: ["userPosts"],
      });
      reset();
      setSelectedFile(null);
      setImgSrc(null);
      toast.success(data.message);
    },
        onError: (data) => {
              toast.error(data.message);
    },
  });

  return (
    <Card className="md:w-[70%] max-w-150 mx-auto">
      <CardHeader className="flex gap-3">
        <Image
          alt="heroui logo"
          height={40}
          radius="sm"
          src={userData?.photo}
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">{userData?.name}</p>
          <p className="text-small text-default-500">Create Post</p>
        </div>
      </CardHeader>
      <Divider />
      <form onSubmit={handleSubmit(submitForm)}>
        <CardBody>
          <Input
            {...register("body")}
            type="text"
            placeholder="What's on your mind?"
          />
        </CardBody>
        <Divider />
        <CardFooter>
          <div className="flex justify-end w-full items-center">
            {imgSrc && <img src={imgSrc} width="100" alt="Preview" />}
            <IoMdImages
              size={30}
              className="text-sky-600 mx-2"
              onClick={() => inputFile.current.click()}
            />
            <Input
              onChange={getImageFile}
              ref={inputFile}
              type="file"
              className="hidden"
            />
            <Button type="submit" color="primary">
              Create
            </Button>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
