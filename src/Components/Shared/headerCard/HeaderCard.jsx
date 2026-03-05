import placeholder from "../../../assets/img/img.jpg";
import DropDown from "../dropDown/DropDown";
import { useContext } from "react";
import { tokenContext } from "../../../context/tokenContext";

export default function HeaderCard({ post }) {
    let { userData } = useContext(tokenContext);

  return (
    <>
      {/* User Info with Three-Dot Menu */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <img
            src={post?.user.photo}
            alt="User Avatar"
            className="w-8 h-8 rounded-full"
          />
          <div>
            /<p className="text-gray-800 font-semibold">{post?.user.name}</p>
            <p className="text-gray-500 text-sm">
              {post?.createdAt.split("T")[0]} at{" "}
              {post?.createdAt.split("T")[1].split(":")[0]}:
              {post?.createdAt.split("T")[1].split(":")[1]}
            </p>
          </div>
        </div>
        <div className="text-gray-500 cursor-pointer">
          {/* Three-dot menu icon */}
          {userData._id === post.user._id && (
            <DropDown postId={post._id} />
          )}
        </div>
      </div>
      {/* Message */}
      <div className="mb-4">
        <p className="text-gray-800">{post?.body}</p>
      </div>
      {/* Image */}
      <div className="mb-4">
        <img
          src={post?.image ? post.image : placeholder}
          alt="Post Image"
          className="w-full h-80 object-cover rounded-md"
        />
      </div>
    </>
  );
}
