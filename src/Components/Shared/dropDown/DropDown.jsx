import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdDeleteSweep } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useContext } from "react";
import { tokenContext } from "../../../context/tokenContext";
import axios from "axios";
import { BaseUrl } from "../../../env/env.enviroment";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function DropDown({ postId }) {
  let { userToken } = useContext(tokenContext);

  async function deleteUserPosts() {
    let { data } = await axios.delete(`${BaseUrl}/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    return data;
  }

  const queryClient = useQueryClient();

  let { mutate } = useMutation({
    mutationFn: deleteUserPosts,
    onSuccess: (data) => {
      console.log(data);
      
      toast.success(data.message);
      queryClient.invalidateQueries({
        queryKey: ["userPosts"],
      });
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      })
    },
        onError: (data) => {
              toast.error(data.message);
    },
  });

  return (
    <>
      <Dropdown>
        <DropdownTrigger>
          <Button variant="bordered" className="bg-transparent">
            <BsThreeDotsVertical />
          </Button>
        </DropdownTrigger>
        <DropdownMenu aria-label="Static Actions">
          <DropdownItem key="edit">
            <FaEdit />
            Update
          </DropdownItem>
          <DropdownItem
            key="delete"
            className="text-danger"
            color="danger"
            onClick={mutate}
          >
            <MdDeleteSweep />
            Delete
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </>
  );
}
